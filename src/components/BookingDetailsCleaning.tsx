// app/(wherever)/BookingDetailsCleaning.tsx
"use client";

import * as React from "react";
import { useRouter } from "next/navigation";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { useCleaningStore } from "@/stores/cleaningStore";
import { bookingDetailsSchema } from "@/app/schema/schema";
import {
  cityFromPostcode,
  newIdempotencyKey,
  trackEvent,
  trackEventOnce,
} from "@/lib/analytics";
import BookingFallback from "@/components/BookingFallback";
import { Loader2 } from "lucide-react";
import { useEffect } from "react";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { sv } from "date-fns/locale";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function BookingDetailsCleaning({ withRut = true }: { withRut?: boolean }) {
  const router = useRouter();
  const postCleaning = useCleaningStore((s) => s.postCleaningBooking);
  const propertySize = useCleaningStore((s) => s.size);
  const postcode = useCleaningStore((s) => s.address.postcode);
  const grandTotal = useCleaningStore(
    (s) => s.priceDetails.totals.grandTotal,
  );
  const submittingRef = React.useRef(false);
  const idempotencyRef = React.useRef(newIdempotencyKey());
  const formRef = React.useRef<HTMLFormElement>(null);
  const [lastPhone, setLastPhone] = React.useState("");
  const resetCleaning = useCleaningStore((s) => s.resetCleaning);

  const [cleanType, setCleanType] = React.useState<"typical" | "inspection">(
    "typical",
  );

  // Default to a valid backend enum value (shown selected below).
  // "" was sent as apartmentKeys:"" and failed backend enum validation.
  const [apartmentKeys, setApartmentKeys] =
    React.useState<string>("Jag ska vara hemma");
  const [timeWindow, setTimeWindow] = React.useState<string>("");

  const [status, setStatus] = React.useState<{
    type: "idle" | "loading" | "success" | "error";
    text?: string;
  }>({ type: "idle" });
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  // --- Calendar state ---
  const [selected, setSelected] = React.useState<Date | undefined>(undefined);
  const [lockedSet, setLockedSet] = React.useState<Set<string>>(new Set());
  const [loadingLocked, setLoadingLocked] = React.useState<boolean>(false);
  const [open, setOpen] = React.useState(false);
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoadingLocked(true);
        const res = await fetch(
          `/api/backend/cleaning/locked-dates/all`,
          {
            cache: "no-store",
          },
        );

        const data = await res.json();

        const arr: string[] = Array.isArray(data)
          ? data.map((x: any) =>
              typeof x === "string" ? x : (x?.ymd ?? x?.date ?? ""),
            )
          : Array.isArray(data?.date)
            ? data.dates
            : [];

        setLockedSet(new Set(arr.map(normalizeYmd)));
      } catch {
        // Calendar still usable; record the failure without PII.
        trackEvent("booking_error", {
          service: "Flyttstädning",
          step: "locked_dates",
          error_type: "api_error",
        });
      } finally {
        if (mounted) setLoadingLocked(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [API_URL]);

  const formatSV = (d?: Date) =>
    d
      ? new Intl.DateTimeFormat("sv-SE", {
          year: "numeric",
          month: "short",
          day: "2-digit",
        }).format(d)
      : "";

  function ymdFromDate(d: Date) {
    const dt = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, "0");
    const day = String(dt.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }
  function normalizeYmd(s: string) {
    const m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (m) return `${m[1]}-${m[2]}-${m[3]}`;
    const d = new Date(s);
    return isNaN(+d) ? s : ymdFromDate(d);
  }

  const disabledMatcher = (date: Date) => {
    const earliest = new Date();
    earliest.setHours(0, 0, 0, 0);
    earliest.setDate(earliest.getDate() + 1); // earliest tomorrow
    const day = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    return day < earliest || lockedSet.has(ymdFromDate(day));
  };

  // Clear error when user starts typing or picking date
  const clearError = (field: string) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  return (
    <section className="max-w-5xl space-y-8">
      <div>
        <h3 className="text-2xl font-semibold text-primary-foreground mb-4">
          Vad ska städas?
        </h3>

        <RadioGroup
          value={cleanType}
          onValueChange={(v) => setCleanType(v as typeof cleanType)}
          className="grid grid-cols-1 md:grid-cols-2 gap-10"
        >
          <div className="flex items-center gap-3">
            <RadioGroupItem
              id="typical-clean"
              value="typical"
              className="h-6 w-6 border-primary data-[state=checked]:bg-primary data-[state=checked]:border-primary"
            />
            <Label
              htmlFor="typical-clean"
              className="text-foreground font-medium cursor-pointer"
            >
              Typiskt för storleken
            </Label>
          </div>

          <div className="flex items-center gap-3">
            <RadioGroupItem
              id="inspection-clean"
              value="inspection"
              className="h-6 w-6 border-primary data-[state=checked]:bg-primary data-[state=checked]:border-primary"
            />
            <Label
              htmlFor="inspection-clean"
              className="text-foreground font-medium cursor-pointer"
            >
              Boka en kostnadsfri besiktning
            </Label>
          </div>
        </RadioGroup>
      </div>

      <div>
        <h3 className="text-2xl font-semibold text-primary-foreground mb-4">
          Bokningsuppgifter
        </h3>

        <form
          ref={formRef}
          onSubmit={async (e) => {
            e.preventDefault();
            if (submittingRef.current) return; // duplicate-submit guard

            setErrors({});
            setStatus({ type: "loading" });

            const form = e.currentTarget as HTMLFormElement;
            const f = Object.fromEntries(new FormData(form).entries());

            // Inject the calendar-selected date (if any) into our validation payload
            const selectedYmd = selected
              ? ymdFromDate(selected)
              : String(f.date || "");

            const result = bookingDetailsSchema.safeParse({
              name: f.name || "",
              email: f.email || "",
              phone: f.phone || "",
              date: selectedYmd || "",
              pnr: f.pnr || "",
              keys: f.keys || "",
              message: f.message || "",
              addressStreet: f.addressStreet || "",
              moveType: f.moveType || "",
              cleanType: f.cleanType,
            });

            if (!result.success) {
              const validationErrors: Record<string, string> = {};
              for (const issue of result.error.issues) {
                const field = String(issue.path[0] ?? "general");
                validationErrors[field] = issue.message;
              }
              setErrors(validationErrors);
              setStatus({ type: "idle" });
              trackEvent("booking_error", {
                service: "Flyttstädning",
                step: "validation",
                error_type: "validation",
              });

              const first = Object.keys(validationErrors)[0];
              document.getElementById(first)?.focus();
              return;
            }

            submittingRef.current = true;
            setLastPhone(result.data.phone);
            trackEvent("booking_step", {
              service: "Flyttstädning",
              step: "submit",
            });
            try {
              const res = await postCleaning(
                "/api/backend",
                {
                  idempotencyKey: idempotencyRef.current,
                  name: String(f.name),
                  email: String(f.email),
                  phone: result.data.phone,
                  personalNumber: result.data.pnr,
                  message: [String(f.message || ""), `Önskad tid: ${timeWindow || "Flexibel – ni väljer"}`, apartmentKeys === "Kodlås / portkod – se meddelande" ? "Nycklar: Kodlås / portkod – se meddelande" : "", f.portkod ? `Portkod/kodlås: ${f.portkod}` : "", f.floor ? `Våning/hiss: ${f.floor}` : "", f.bathrooms ? `Antal badrum: ${f.bathrooms}` : "", postcode ? `Postnummer/ort: ${postcode}${cityFromPostcode(postcode) ? ` ${cityFromPostcode(postcode)}` : ""}` : "", withRut ? "Pris med RUT" : "Pris utan RUT (före RUT-avdrag)"].filter(Boolean).join(" | "),
                  // Backend enum only allows the two values below.
                  // "Kodlås / portkod" is kept in the message above and
                  // mapped to key handover; empty falls back to at-home.
                  keys:
                    apartmentKeys === "Jag ska lämna nycklarna till er" ||
                    apartmentKeys === "Kodlås / portkod – se meddelande"
                      ? "Jag ska lämna nycklarna till er"
                      : "Jag ska vara hemma",
                  date: selectedYmd,
                  addressStreet: String(f.addressStreet || ""),
                  cleanType: cleanType as "typical" | "inspection" | undefined,
                },
              );

              const bookingId = res?.data?.bookingNumber;
              // Conversions fire ONLY here, after confirmed backend
              // success, deduped by transaction_id. No PII, and the
              // thank-you URL carries no params at all (booking number
              // is sequential/guessable; name/email/phone/date must
              // never travel in a URL).
              const transactionId = String(
                bookingId ?? idempotencyRef.current,
              );
              const value = grandTotal > 0 ? grandTotal : undefined;
              const city = cityFromPostcode(postcode);
              trackEventOnce(
                `booking_complete_${transactionId}`,
                "booking_complete",
                {
                  service: "Flyttstädning",
                  booking_id: String(bookingId ?? ""),
                  transaction_id: transactionId,
                  value,
                  currency: "SEK",
                  city,
                  property_size: propertySize || undefined,
                },
              );
              trackEventOnce(
                `generate_lead_${transactionId}`,
                "generate_lead",
                {
                  form_name: "boka_flyttstadning",
                  service: "Flyttstädning",
                  transaction_id: transactionId,
                  value,
                  currency: "SEK",
                  city,
                  property_size: propertySize || undefined,
                },
              );
              form.reset();
              setSelected(undefined);
              resetCleaning();
              router.replace("/bokning-tack");
            } catch (err) {
              // Preserve all entered data; offer retry + callback.
              // Surface backend reason (e.g. date already booked) instead of only generic.
              submittingRef.current = false;
              trackEvent("booking_error", {
                service: "Flyttstädning",
                step: "submit",
                error_type: "api_error",
              });
              setStatus({
                type: "error",
                text: `Vi kunde tyvärr inte skicka bokningen just nu.${err instanceof Error && err.message && err.message !== "Request failed" ? ` Orsak: ${err.message}` : ""} Dina uppgifter finns kvar – försök igen, eller ring oss på 010-808 56 25.`,
              });
            }
          }}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Field
              id="name"
              label="Namn"
              required
              error={errors.name}
              onChange={() => clearError("name")}
              inputProps={{ name: "name", placeholder: "Namn" }}
            />

            <Field
              id="email"
              label="E-post"
              type="email"
              required
              error={errors.email}
              onChange={() => clearError("email")}
              inputProps={{ name: "email", placeholder: "E-post" }}
            />

            <Field
              id="phone"
              label="Telefon"
              help="Mellanslag, bindestreck och +46 går bra."
              error={errors.phone}
              required
              onChange={() => clearError("phone")}
              inputProps={{
                name: "phone",
                inputMode: "tel",
                placeholder: "070 123 45 67",
              }}
            />

            {/* Date field with popover calendar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="date">
                  Datum <span className="text-red-500">*</span>
                </Label>
              </div>

              <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    className={`w-full flex items-center justify-between rounded-xl border bg-background px-3 py-2 text-left shadow-sm hover:bg-accent/40 transition-colors
          ${errors.date ? "border-red-500" : ""}`}
                    onClick={() => {
                      (clearError("date"), setOpen(true));
                    }}
                    aria-label="Välj datum"
                  >
                    <span
                      className={
                        selected ? "text-foreground" : "text-muted-foreground"
                      }
                    >
                      {selected ? formatSV(selected) : "Välj datum"}
                    </span>
                    <CalendarIcon className="h-4 w-4 opacity-70" />
                  </button>
                </PopoverTrigger>

                <PopoverContent className="p-2 w-auto" align="start">
                  <Calendar
                    mode="single"
                    selected={selected}
                    onSelect={(d) => {
                      setSelected(d);
                      clearError("date");
                      setOpen(false);
                    }}
                    disabled={disabledMatcher}
                    weekStartsOn={1}
                    locale={sv}
                    showOutsideDays
                    initialFocus
                    modifiers={{
                      locked: (day) => lockedSet.has(ymdFromDate(day)),
                    }}
                    modifiersClassNames={{
                      locked:
                        "opacity-40 line-through text-red-500 pointer-events-none",
                    }}
                    classNames={{
                      caption: "relative flex items-center justify-center py-2 px-10 min-h-10",
                      caption_label: "text-sm font-medium",
                      nav: "absolute inset-x-0 top-0 flex items-center justify-between pointer-events-none",
                      nav_button:
                        "h-8 w-8 rounded-md border bg-white hover:bg-accent pointer-events-auto relative z-10",
                      table: "w-full border-collapse",
                      head_row:
                        "grid grid-cols-7 text-xs text-muted-foreground",
                      head_cell: "py-1 text-center",
                      row: "grid grid-cols-7 mt-1",
                      cell: "relative p-0",
                      day: "h-10 w-10 p-0 mx-auto rounded-md hover:bg-accent aria-selected:opacity-100",
                      day_selected:
                        "bg-primary text-primary-foreground hover:bg-primary",
                      day_today: "font-semibold underline",
                      day_outside: "text-muted-foreground/50 opacity-60",
                      day_disabled:
                        "opacity-40 line-through pointer-events-none",
                    }}
                  />
                </PopoverContent>
              </Popover>

              {/* Hidden input so FormData still has "date" for Zod & submit */}
              <input
                type="hidden"
                name="date"
                value={selected ? ymdFromDate(selected) : ""}
              />
              {errors.date && (
                <p className="text-sm text-red-500">{errors.date}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label>Önskad starttid</Label>
              <Select value={timeWindow || undefined} onValueChange={setTimeWindow}>
                <SelectTrigger className="rounded-xl"><SelectValue placeholder="Välj starttid (valfritt)" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Förmiddag 08–12">Förmiddag 08–12</SelectItem>
                  <SelectItem value="Eftermiddag 12–17">Eftermiddag 12–17</SelectItem>
                  <SelectItem value="Flexibel – ni väljer">Flexibel – ni väljer</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-sm text-muted-foreground">Tiden är när vi börjar. Flexibel betyder att vi väljer starttid. Vi bekräftar exakt tid inom en arbetsdag. Avbokning 24 timmar innan är inget problem.</p>
            </div>
            <Field
              id="pnr"
              label="Personnummer"
              required
              help="Behövs för faktura och RUT-avdrag. ÅÅMMDD-XXXX eller ÅÅÅÅMMDD-XXXX går bra."
              error={errors.pnr}
              onChange={() => clearError("pnr")}
              inputProps={{ name: "pnr", inputMode: "numeric", placeholder: "ÅÅMMDD-XXXX eller ÅÅÅÅMMDD-XXXX" }}
            />

            <Field
              id="addressStreet"
              label="Adress"
              required
              error={errors.addressStreet}
              onChange={() => clearError("addressStreet")}
              inputProps={{ name: "addressStreet", placeholder: "Adress" }}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="keys">Lägenhetsnycklar</Label>
            <Select value={apartmentKeys} onValueChange={setApartmentKeys}>
              <SelectTrigger className="rounded-xl">
                <SelectValue placeholder="Välj alternativ" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Jag ska lämna nycklarna till er">
                  Jag ska lämna nycklarna till er
                </SelectItem>
                <SelectItem value="Kodlås / portkod – se meddelande">Kodlås / portkod – se meddelande</SelectItem>
                <SelectItem value="Jag ska vara hemma">
                  Jag ska vara hemma
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Field id="portkod" label="Portkod / kodlås (om det finns)" help="Påverkar inte priset – allt ingår." inputProps={{ name: "portkod", placeholder: "Portkod" }} />
            <Field id="floor" label="Våning och hiss" help="Påverkar inte priset." inputProps={{ name: "floor", placeholder: "T.ex. våning 3, hiss finns" }} />
            <Field id="bathrooms" label="Antal badrum" help="Extra badrum ingår – påverkar inte priset." inputProps={{ name: "bathrooms", inputMode: "numeric", placeholder: "1" }} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Meddelande</Label>
            <Textarea
              id="message"
              name="message"
              placeholder="Meddelande"
              className={`min-h-[140px] rounded-xl placeholder:text-foreground/60 ${
                errors.message ? "border-red-500" : ""
              }`}
              onChange={() => clearError("message")}
            />
            {errors.message && (
              <p className="text-sm text-red-500">{errors.message}</p>
            )}
          </div>

          {status.type === "error" && (
            <>
              <p className="text-red-500 text-sm font-medium bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                {status.text}
              </p>
              <BookingFallback
                service="Flyttstädning"
                step="submit"
                text="Vi kunde tyvärr inte skicka bokningen just nu. Lämna ditt telefonnummer så hjälper vi dig med bokningen, eller ring oss på 010-808 56 25."
                initialPhone={lastPhone}
                onRetry={() => formRef.current?.requestSubmit()}
              />
            </>
          )}
          {status.type === "success" && (
            <p className="text-green-600 text-sm font-medium bg-green-50 border border-green-200 rounded-lg px-4 py-3">
              {status.text}
            </p>
          )}

          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" required className="mt-1 h-4 w-4 accent-[#007a7b]" />
            <span>
              Jag godkänner{" "}
              <a href="/integritetspolicy" target="_blank" rel="noreferrer" className="font-semibold text-teal-700 underline underline-offset-4">
                villkoren och integritetspolicyn
              </a>
              . Bokningen är inte bindande förrän vi bekräftat datum och pris.
            </span>
          </label>

          {/* Submit: honest CTA with price summary adjacent, sticky on mobile */}
          <div className="sticky bottom-0 z-30 -mx-4 border-t bg-background/95 px-4 py-3 backdrop-blur sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:px-0 sm:py-0 sm:pt-4">
            <p className="mb-2 text-center text-sm font-semibold sm:text-left">
              {propertySize ? `${propertySize} kvm · ` : ""}
              {postcode ? `${postcode}${cityFromPostcode(postcode) ? ` ${cityFromPostcode(postcode)}` : ""} · ` : ""}
              {grandTotal > 0
                ? `${new Intl.NumberFormat("sv-SE").format(grandTotal * (withRut ? 1 : 2))} kr ${withRut ? "efter RUT" : "före RUT"} · allt ingår`
                : `Fast pris ${withRut ? "efter RUT" : "före RUT"} · allt ingår`}
              {" "}· Inte bindande – vi bekräftar datum och pris först.
            </p>
            <div className="flex justify-center sm:justify-start">
            <Button
              type="submit"
              disabled={status.type === "loading"}
              className="bg-primary text-white hover:bg-primary/90 px-8 sm:px-12 h-11 sm:h-12 rounded-full text-sm sm:text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 disabled:hover:scale-100 disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto sm:min-w-[200px]"
            >
              {status.type === "loading" ? (
                <span className="flex items-center justify-center gap-2 text-white">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Skickar...</span>
                </span>
              ) : (
                "Skicka förfrågan – inte bindande, svar inom en arbetsdag"
              )}
            </Button>
            </div>
            <p className="mt-2 text-center text-xs text-muted-foreground sm:text-left">Kostnadsfri avbokning fram till 24 timmar innan.</p>
          </div>
        </form>
      </div>
    </section>
  );
}

/* --- small field helper to keep JSX tidy --- */
function Field({
  id,
  label,
  help,
  required,
  type,
  error,
  onChange,
  inputProps,
}: {
  id: string;
  label: string;
  help?: string;
  required?: boolean;
  type?: React.InputHTMLAttributes<HTMLInputElement>["type"];
  error?: string;
  onChange?: () => void;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>
        {label} {required && <span className="text-red-500">*</span>}
      </Label>
      <Input
        id={id}
        type={type}
        onChange={onChange}
        className={`rounded-xl placeholder:text-foreground/60 ${
          error ? "border-red-500" : ""
        }`}
        {...inputProps}
      />
      {help && !error && <p className="text-sm text-muted-foreground">{help}</p>}
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
}
