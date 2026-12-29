"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  cityFromPostcode,
  newIdempotencyKey,
  trackEvent,
  trackEventOnce,
} from "@/lib/analytics";
import {
  SWEDIANA_PHONE_DISPLAY,
  SWEDIANA_PHONE_HREF,
} from "@/components/BookingFallback";

const API_BASE = "/api/backend"; // same-origin proxy, no CORS

export const QUOTE_SERVICES = [
  "Flyttstädning",
  "Flytthjälp",
  "Flytt och flyttstädning",
  "Byggstädning",
  "Företagsstädning",
  "Fönsterputs",
] as const;

/**
 * Quote ("Få gratis offert") vs booking split: this short form asks
 * for NO personnummer and no commitment — name, phone, postcode, kvm
 * and desired date only. Plus a "Ring mig" quick option (phone +
 * service).
 *
 * Backend (swediana_backend, checked 2026-12-27): there is no quote
 * endpoint. Existing public endpoints used here:
 *   POST /contact/submit { name, email, phone, subject, message }
 *     — email is required by ContactModel, so a clearly labelled
 *       placeholder is sent and the message says "ring kunden".
 *       Backend fix recommended: make email optional, then drop the
 *       placeholder. NOTE: contact/phone leads get NO email
 *       notification today; they only appear in the admin lists.
 *   POST /phone { phone, service } — callback list with status flow.
 * The quote posts to both and succeeds if either captures the lead;
 * if both fail (backend down) we say so and show the phone number —
 * never a fake success.
 *
 * Spam/duplicate guards: honeypot field, in-flight ref + disabled
 * button, success state replaces the form, generate_lead fires once
 * per submission (trackEventOnce keyed by a per-form id).
 */
export default function QuoteForm({
  defaultService = "Flyttstädning",
}: {
  defaultService?: string;
}) {
  const [mode, setMode] = React.useState<"quote" | "callback">("quote");
  const [service, setService] = React.useState(defaultService);
  const [state, setState] = React.useState<
    "idle" | "sending" | "sent" | "failed"
  >("idle");
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const sendingRef = React.useRef(false);
  const leadKeyRef = React.useRef(newIdempotencyKey());
  const honeypotRef = React.useRef<HTMLInputElement>(null);
  const formRef = React.useRef<HTMLFormElement>(null);

  const today = new Date().toISOString().slice(0, 10);

  async function postJson(path: string, body: unknown): Promise<boolean> {
    try {
      const res = await fetch(`${API_BASE}${path}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sendingRef.current || state === "sent") return;
    if (honeypotRef.current?.value) {
      setState("sent"); // bot: pretend success, send/fire nothing
      return;
    }
    const f = Object.fromEntries(
      new FormData(e.currentTarget).entries(),
    ) as Record<string, string>;
    const phone = String(f.phone || "").trim();
    const nextErrors: Record<string, string> = {};
    if (!/^[+0-9][0-9\s-]{6,}$/.test(phone)) {
      nextErrors.phone = "Ange ett giltigt telefonnummer.";
    }
    if (mode === "quote") {
      if (String(f.name || "").trim().length < 2) {
        nextErrors.name = "Ange ditt namn.";
      }
      if (!/^\d{3}\s?\d{2}$/.test(String(f.postcode || "").trim())) {
        nextErrors.postcode = "Ange postnummer (5 siffror).";
      }
      const kvm = Number(f.kvm);
      if (!Number.isFinite(kvm) || kvm < 1 || kvm > 1000) {
        nextErrors.kvm = "Ange bostadens yta i kvm.";
      }
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    sendingRef.current = true;
    setState("sending");
    try {
      if (mode === "callback") {
        const ok = await postJson("/phone", {
          phone,
          service: `${service} (återuppringning)`,
        });
        if (!ok) throw new Error("callback_failed");
        trackEvent("callback_request", { service, form_name: "ring_mig" });
        trackEventOnce(`generate_lead_${leadKeyRef.current}`, "generate_lead", {
          form_name: "ring_mig",
          service,
        });
      } else {
        const postcode = String(f.postcode || "").trim();
        const kvm = Number(f.kvm);
        const message = [
          `Offertförfrågan: ${service}`,
          `Postnummer: ${postcode}`,
          `Yta: ${kvm} kvm`,
          `Önskat datum: ${String(f.date || "ej angivet")}`,
          "E-post ej angiven i offertformuläret – ring kunden.",
        ].join("\n");
        const [contactOk, phoneOk] = await Promise.all([
          postJson("/contact/submit", {
            name: String(f.name || "").trim(),
            // ContactModel requires email; placeholder is labelled in
            // the message above. Remove once backend makes it optional.
            email: "offert-utan-epost@swediana.se",
            phone,
            subject: `Offertförfrågan – ${service}`,
            message,
          }),
          postJson("/phone", { phone, service: `Offert – ${service}` }),
        ]);
        if (!contactOk && !phoneOk) throw new Error("quote_failed");
        trackEventOnce(`generate_lead_${leadKeyRef.current}`, "generate_lead", {
          form_name: "offert",
          service,
          city: cityFromPostcode(postcode),
          property_size: kvm,
        });
      }
      setState("sent");
    } catch {
      setState("failed");
      trackEvent("booking_error", {
        service,
        step: mode === "quote" ? "quote_submit" : "callback_submit",
        error_type: "api_error",
      });
    } finally {
      sendingRef.current = false;
    }
  };

  if (state === "sent") {
    return (
      <div className="rounded-2xl border-2 border-[#007a7b]/20 bg-white p-6 shadow-lg sm:p-8">
        <h2 className="text-2xl font-bold">Tack för din förfrågan!</h2>
        <p className="mt-3 text-base leading-relaxed">
          Vi har tagit emot den och återkommer så snart som möjligt.
          Vill du ha svar direkt? Ring oss på{" "}
          <a href={SWEDIANA_PHONE_HREF} className="font-semibold text-teal-700">
            {SWEDIANA_PHONE_DISPLAY}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border-2 border-[#007a7b]/20 bg-white p-6 shadow-lg sm:p-8">
      <h2 className="text-2xl font-bold sm:text-3xl">Få gratis offert</h2>
      <p className="mt-3 text-base leading-relaxed">
        Kostnadsfritt och utan förbindelser. Inget personnummer krävs.
      </p>

      <div className="mt-6 flex gap-2" role="tablist" aria-label="Välj formulär">
        <Button
          type="button"
          variant={mode === "quote" ? "default" : "outline"}
          onClick={() => setMode("quote")}
          aria-selected={mode === "quote"}
        >
          Få gratis offert
        </Button>
        <Button
          type="button"
          variant={mode === "callback" ? "default" : "outline"}
          onClick={() => setMode("callback")}
          aria-selected={mode === "callback"}
        >
          Ring mig
        </Button>
      </div>

      <form ref={formRef} onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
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

        <div className="space-y-1">
          <Label htmlFor="quote-service">Tjänst</Label>
          <select
            id="quote-service"
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="h-11 w-full rounded-xl border border-input bg-white px-3 text-base"
          >
            {QUOTE_SERVICES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {mode === "quote" && (
          <>
            <div className="space-y-1">
              <Label htmlFor="quote-name">Namn</Label>
              <Input
                id="quote-name"
                name="name"
                autoComplete="name"
                placeholder="Ditt namn"
                className={errors.name ? "border-red-500" : ""}
              />
              {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1">
                <Label htmlFor="quote-postcode">Postnummer</Label>
                <Input
                  id="quote-postcode"
                  name="postcode"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  placeholder="753 10"
                  className={errors.postcode ? "border-red-500" : ""}
                />
                {errors.postcode && (
                  <p className="text-sm text-red-500">{errors.postcode}</p>
                )}
              </div>
              <div className="space-y-1">
                <Label htmlFor="quote-kvm">Yta (kvm)</Label>
                <Input
                  id="quote-kvm"
                  name="kvm"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={1000}
                  placeholder="70"
                  className={errors.kvm ? "border-red-500" : ""}
                />
                {errors.kvm && <p className="text-sm text-red-500">{errors.kvm}</p>}
              </div>
            </div>
            <div className="space-y-1">
              <Label htmlFor="quote-date">Önskat datum</Label>
              <Input id="quote-date" name="date" type="date" min={today} />
            </div>
          </>
        )}

        <div className="space-y-1">
          <Label htmlFor="quote-phone">Telefonnummer</Label>
          <Input
            id="quote-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="07X-XXX XX XX"
            className={errors.phone ? "border-red-500" : ""}
          />
          {errors.phone && <p className="text-sm text-red-500">{errors.phone}</p>}
        </div>

        {state === "failed" && (
          <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700" role="alert">
            Det gick tyvärr inte att skicka just nu. Dina uppgifter finns
            kvar i formuläret – försök igen, eller ring oss på{" "}
            <a href={SWEDIANA_PHONE_HREF} className="font-semibold underline">
              {SWEDIANA_PHONE_DISPLAY}
            </a>
            .
          </p>
        )}

        <Button
          type="submit"
          disabled={state === "sending"}
          className="w-full bg-[#007a7b] px-8 py-4 text-base font-bold text-white hover:bg-[#006667] sm:w-auto"
        >
          {state === "sending"
            ? "Skickar..."
            : mode === "quote"
              ? "Få min kostnadsfria offert"
              : "Ring mig"}
        </Button>
        <p className="text-sm text-gray-600">
          Kostnadsfritt och utan förbindelser. Inget personnummer krävs.
          Du kan också ringa{" "}
          <a href={SWEDIANA_PHONE_HREF} className="font-semibold text-teal-700">
            {SWEDIANA_PHONE_DISPLAY}
          </a>
          .
        </p>
      </form>
    </div>
  );
}
