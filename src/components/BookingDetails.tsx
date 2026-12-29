"use client";

import * as React from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useBookingStore } from "@/stores/bookingStore";
import { bookingDetailsSchema } from "../app/schema/schema";
import {
  cityFromPostcode,
  newIdempotencyKey,
  trackEvent,
  trackEventOnce,
} from "@/lib/analytics";
import BookingFallback from "@/components/BookingFallback";
import { useRouter } from "next/navigation";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { CalendarIcon, Loader2 } from "lucide-react";
import { useEffect } from "react";
import { Calendar } from "@/components/ui/calendar";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
export default function BookingDetails() {
  const router = useRouter();

  const postBooking = useBookingStore((s) => s.postBooking);
  const propertySize = useBookingStore((s) => s.sizeValue);
  const postcode = useBookingStore((s) => s.from.postcode);
  const grandTotal = useBookingStore(
    (s) => s.priceDetails.totals.grandTotal,
  );
  const submittingRef = React.useRef(false);
  const idempotencyRef = React.useRef(newIdempotencyKey());
  const formRef = React.useRef<HTMLFormElement>(null);
  const [lastPhone, setLastPhone] = React.useState("");
  const resetBooking = useBookingStore((s) => s.resetBooking);

  const [moveType, setMoveType] = React.useState<"typical" | "inspection">(
    "typical"
  );
  const [selected, setSelected] = React.useState<Date | undefined>(undefined);
  const [lockedSet, setLockedSet] = React.useState<Set<string>>(new Set());
  const [loadingLocked, setLoadingLocked] = React.useState<boolean>(false);

  const [open, setOpen] = React.useState(false);

  const [status, setStatus] = React.useState<{
    type: "idle" | "loading" | "success" | "error";
    text?: string;
  }>({ type: "idle" });

  const [errors, setErrors] = React.useState<Record<string, string>>({});
  // Default to a valid backend enum value (shown selected below).
  // "" was sent as apartmentKeys:"" and failed backend enum validation.
  const [apartmentKeys, setApartmentKeys] =
    React.useState<string>("Jag ska vara hemma");

  // Clear error when user starts typing
  const clearError = (field: string) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoadingLocked(true);
        const res = await fetch(
          `/api/backend/moving/locked-dates/all`,
          {
            cache: "no-store",
          }
        );

        const data = await res.json();

        const arr: string[] = Array.isArray(data)
          ? data.map((x: any) =>
              typeof x === "string" ? x : x?.ymd ?? x?.date ?? ""
            )
          : Array.isArray(data?.date)
          ? data.dates
          : [];

        setLockedSet(new Set(arr.map(normalizeYmd)));
      } catch {
        // Calendar still usable; record the failure without PII.
        trackEvent("booking_error", {
          service: "Flytthjälp",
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
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const day = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    return day < today || lockedSet.has(ymdFromDate(day));
  };

  return (
    <section className="max-w-5xl space-y-8">
      {/* Vad ska flyttas? */}
      <div>
        <h3 className="text-2xl font-semibold text-primary-foreground mb-4">
          Vad ska flyttas?
        </h3>

        <RadioGroup
          value={moveType}
          onValueChange={(v) => setMoveType(v as typeof moveType)}
          className="grid grid-cols-1 md:grid-cols-2 gap-10"
        >
          <div className="flex items-center gap-3">
            <RadioGroupItem
              id="typical"
              value="typical"
              className="h-6 w-6 border-primary data-[state=checked]:bg-primary data-[state=checked]:border-primary"
            />
            <Label
              htmlFor="typical"
              className="text-foreground font-medium cursor-pointer"
            >
              Typiskt för storleken
            </Label>
          </div>

          <div className="flex items-center gap-3">
            <RadioGroupItem
              id="inspection"
              value="inspection"
              className="h-6 w-6 border-primary data-[state=checked]:bg-primary data-[state=checked]:border-primary"
            />
            <Label
              htmlFor="inspection"
              className="text-foreground font-medium cursor-pointer"
            >
              Boka en kostnadsfri besiktning
            </Label>
          </div>
        </RadioGroup>
      </div>

      {/* Bokningsuppgifter */}
      <div>
        <h3 className="text-2xl font-semibold text-primary-foreground mb-4">
          Bokningsuppgifter
        </h3>

        <form
          ref={formRef}
          onSubmit={async (e) => {
            e.preventDefault();
            if (submittingRef.current) return; // duplicate-submit guard

            // Clear previous errors and status
            setErrors({});
            setStatus({ type: "loading" });

            const form = e.currentTarget as HTMLFormElement;
            const f = Object.fromEntries(new FormData(form).entries());

            // Validate with Zod
            const result = bookingDetailsSchema.safeParse({
              name: f.name || "",
              email: f.email || "",
              phone: f.phone || "",
              date: f.date || "",
              pnr: f.pnr || "",
              keys: f.keys || "",
              message: f.message || "",
              addressStreet: f.addressStreet || "",
              moveType: f.moveType || "",
            });

            if (!result.success) {
              // Extract errors
              const validationErrors: Record<string, string> = {};
              result.error.issues.forEach((err) => {
                const field = err.path[0] as string;
                validationErrors[field] = err.message;
              });
              setErrors(validationErrors);
              setStatus({ type: "idle" });
              trackEvent("booking_error", {
                service: "Flytthjälp",
                step: "validation",
                error_type: "validation",
              });

              // Scroll to first error
              const firstError = Object.keys(validationErrors)[0];
              document.getElementById(firstError)?.focus();
              return;
            }

            submittingRef.current = true;
            setLastPhone(String(f.phone || ""));
            trackEvent("booking_step", {
              service: "Flytthjälp",
              step: "submit",
            });
            try {
              const res = await postBooking("/api/backend", {
                idempotencyKey: idempotencyRef.current,
                name: String(f.name),
                email: String(f.email),
                phone: String(f.phone || ""),
                pnr: String(f.pnr || ""),
                // Backend enum only allows the two values below;
                // anything else (incl. empty) falls back to at-home.
                keys:
                  apartmentKeys === "Jag ska lämna nycklarna till er"
                    ? "Jag ska lämna nycklarna till er"
                    : "Jag ska vara hemma",
                message: String(f.message || ""),
                date: String(f.date || ""),
                addressStreet: String(f.addressStreet || ""),
                moveType: moveType as "typical" | "inspection" | undefined,
              });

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
                  service: "Flytthjälp",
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
                  form_name: "boka_flytthjalp",
                  service: "Flytthjälp",
                  transaction_id: transactionId,
                  value,
                  currency: "SEK",
                  city,
                  property_size: propertySize || undefined,
                },
              );
              form.reset();
              resetBooking();
              router.replace("/bokning-tack");
            } catch (err) {
              // Preserve all entered data; offer retry + callback.
              // Surface backend reason (e.g. date already booked) instead of only generic.
              submittingRef.current = false;
              trackEvent("booking_error", {
                service: "Flytthjälp",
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
          {/* 2-column grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name">
                Namn <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                name="name"
                placeholder="Namn"
                className={`rounded-xl placeholder:text-foreground/60 ${
                  errors.name ? "border-red-500" : ""
                }`}
                onChange={() => clearError("name")}
              />
              {errors.name && (
                <p className="text-sm text-red-500">{errors.name}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">
                E-post <span className="text-red-500">*</span>
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="E-post"
                className={`rounded-xl placeholder:text-foreground/60 ${
                  errors.email ? "border-red-500" : ""
                }`}
                onChange={() => clearError("email")}
              />
              {errors.email && (
                <p className="text-sm text-red-500">{errors.email}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">
                Adress <span className="text-red-500">*</span>
              </Label>
              <Input
                id="addressStreet"
                name="addressStreet"
                placeholder="Adress"
                className={`rounded-xl placeholder:text-foreground/60 ${
                  errors.addressStreet ? "border-red-500" : ""
                }`}
                onChange={() => clearError("addressStreet")}
              />
              {errors.addressStreet && (
                <p className="text-sm text-red-500">{errors.addressStreet}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">
                Telefon <span className="text-red-500">*</span>
              </Label>
              <Input
                id="phone"
                name="phone"
                inputMode="tel"
                placeholder="0701234567"
                className={`rounded-xl placeholder:text-foreground/60 ${
                  errors.phone ? "border-red-500" : ""
                }`}
                onChange={() => clearError("phone")}
              />
              {errors.phone && (
                <p className="text-sm text-red-500">{errors.phone}</p>
              )}
            </div>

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
                      clearError("date"), setOpen(true);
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
                      caption: "flex items-center justify-between py-2 px-2",
                      caption_label: "text-sm font-medium",
                      nav: "flex items-center gap-1",
                      nav_button:
                        "h-8 w-8 rounded-md border bg-transparent hover:bg-accent",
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
              <Label htmlFor="pnr">
                Personnummer <span className="text-red-500">*</span>
              </Label>
              <Input
                id="pnr"
                name="pnr"
                placeholder="ÅÅMMDD-XXXX"
                className={`rounded-xl placeholder:text-foreground/60 ${
                  errors.pnr ? "border-red-500" : ""
                }`}
                onChange={() => clearError("pnr")}
              />
              {errors.pnr && (
                <p className="text-sm text-red-500">{errors.pnr}</p>
              )}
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
                  <SelectItem value="Jag ska vara hemma">
                    Jag ska vara hemma
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Message */}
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

          {/* Feedback (only one shows at a time) */}
          {status.type === "error" && (
            <>
              <p className="text-red-500 text-sm font-medium bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                {status.text}
              </p>
              <BookingFallback
                service="Flytthjälp"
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

          {/* Submit */}
          <div className="flex justify-center sm:justify-start pt-4">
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
                "Boka"
              )}
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
