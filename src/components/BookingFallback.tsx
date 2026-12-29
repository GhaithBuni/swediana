"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { trackEvent, trackEventOnce } from "@/lib/analytics";

const API_BASE = "/api/backend"; // same-origin proxy, no CORS
export const SWEDIANA_PHONE_DISPLAY = "010-808 56 25";
export const SWEDIANA_PHONE_HREF = "tel:+46108085625";

/**
 * Booking resilience fallback. Shown when a price/booking API call
 * fails (e.g. backend down): the visitor keeps everything they typed
 * (this renders inline, the form is never reset), can retry, leave a
 * callback number, or call. Never shows a 0 kr price.
 *
 * Callback posts to the existing public backend endpoint POST /phone
 * { phone, service }. If the backend itself is down that post fails
 * too — then we say so honestly and push the phone call instead of
 * pretending the lead was captured.
 */
export default function BookingFallback({
  service,
  step,
  onRetry,
  initialPhone = "",
  text = "Vi kunde tyvärr inte hämta priset just nu. Lämna ditt telefonnummer så hjälper vi dig med bokningen, eller ring oss på 010-808 56 25.",
}: {
  service: string;
  step: string;
  onRetry?: () => void;
  initialPhone?: string;
  text?: string;
}) {
  const [phone, setPhone] = React.useState(initialPhone);
  const [state, setState] = React.useState<
    "idle" | "sending" | "sent" | "failed"
  >("idle");
  const [phoneError, setPhoneError] = React.useState("");
  const sendingRef = React.useRef(false);
  const honeypotRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (initialPhone) setPhone((prev) => prev || initialPhone);
  }, [initialPhone]);

  const submitCallback = async () => {
    if (sendingRef.current || state === "sent") return;
    // Honeypot: bots fill the hidden field; pretend success, send nothing.
    if (honeypotRef.current?.value) {
      setState("sent");
      return;
    }
    const value = phone.trim();
    if (!/^[+0-9][0-9\s-]{6,}$/.test(value)) {
      setPhoneError("Ange ett giltigt telefonnummer.");
      return;
    }
    setPhoneError("");
    sendingRef.current = true;
    setState("sending");
    try {
      const res = await fetch(`${API_BASE}/phone`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: value,
          service: `${service} (återuppringning)`,
        }),
      });
      if (!res.ok) throw new Error("callback_failed");
      setState("sent");
      trackEvent("callback_request", {
        service,
        step,
        form_name: "booking_fallback",
      });
      trackEventOnce(
        `generate_lead_callback_${service}_${step}`,
        "generate_lead",
        { form_name: "booking_fallback", service },
      );
    } catch {
      setState("failed");
      trackEvent("booking_error", {
        service,
        step: "callback_submit",
        error_type: "api_error",
      });
    } finally {
      sendingRef.current = false;
    }
  };

  return (
    <Alert variant="destructive" className="w-full" role="alert">
      <AlertTitle>Något gick fel just nu</AlertTitle>
      <AlertDescription className="space-y-4 text-sm">
        <p>
          {text} Dina uppgifter i formuläret finns kvar. Du kan också
          ringa{" "}
          <a href={SWEDIANA_PHONE_HREF} className="font-semibold underline">
            {SWEDIANA_PHONE_DISPLAY}
          </a>
          .
        </p>

        {state === "sent" ? (
          <p className="font-medium text-green-700">
            Tack! Vi ringer upp dig så snart som möjligt.
          </p>
        ) : (
          <div className="space-y-2">
            <label htmlFor={`callback-phone-${step}`} className="font-medium">
              Telefonnummer för återuppringning
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Input
                id={`callback-phone-${step}`}
                type="tel"
                autoComplete="tel"
                placeholder="07X-XXX XX XX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                onKeyDown={(e) => {
                  // Inside a booking <form>, Enter must not resubmit it.
                  if (e.key === "Enter") {
                    e.preventDefault();
                    void submitCallback();
                  }
                }}
                disabled={state === "sending"}
                className="bg-white text-foreground"
              />
              {/* Honeypot (hidden from people, catches simple bots) */}
              <input
                ref={honeypotRef}
                type="text"
                name="company_website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              <Button
                type="button"
                onClick={submitCallback}
                disabled={state === "sending"}
                className="shrink-0"
              >
                {state === "sending" ? "Skickar..." : "Ring mig"}
              </Button>
              {onRetry && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={onRetry}
                  disabled={state === "sending"}
                  className="shrink-0 bg-white"
                >
                  Försök igen
                </Button>
              )}
            </div>
            {phoneError && <p className="text-red-600">{phoneError}</p>}
            {state === "failed" && (
              <p className="font-medium">
                Det gick tyvärr inte att skicka just nu. Ring oss på{" "}
                <a href={SWEDIANA_PHONE_HREF} className="font-semibold underline">
                  {SWEDIANA_PHONE_DISPLAY}
                </a>{" "}
                så hjälper vi dig direkt.
              </p>
            )}
          </div>
        )}
      </AlertDescription>
    </Alert>
  );
}
