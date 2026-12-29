"use client";

import React, { useEffect, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import BookingDetailsCleaning from "@/components/BookingDetailsCleaning";
import CleaningSummaryCard from "@/components/CleaningSummaryCard";
import { useCleaningStore } from "@/stores/cleaningStore";
import { initialCleaningSchema } from "../schema/schema";
import { trackEvent } from "@/lib/analytics";
import BookingFallback from "@/components/BookingFallback";
import { calculateFlyttstadningPrice } from "@/components/PriceCalculator";
import { cityFromPostcode } from "@/lib/analytics";

// Booking flow previously served at /flyttstad, which now 301-redirects
// to the /flyttstadning-uppsala landing page.
const BokaFlyttstadningPage = () => {
  const { address, setAddress, size, setSize, fetchCleaningPrices } =
    useCleaningStore();
  const sizeRef = useRef<HTMLInputElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [visible, setVisible] = useState(false);
  const [priceError, setPriceError] = useState(false);
  const loadingRef = useRef(false);
  const startedRef = useRef(false);
  const detailsRef = useRef<HTMLDivElement>(null);
  const [sizeInput, setSizeInput] = useState(0);
  const [ort, setOrt] = useState("");
  const [withRut, setWithRut] = useState(true);

  // Prefill the area from the price calculator CTA
  // (/boka-flyttstadning?kvm=70). Read window.location in an effect instead
  // of useSearchParams, so this page needs no Suspense boundary at build.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const param = params.get("kvm");
    const ortParam = params.get("ort");
    if (ortParam && /^[A-Za-zÅÄÖåäö -]{2,30}$/.test(ortParam)) setOrt(ortParam);
    if (params.get("rut") === "0") setWithRut(false);
    const kvm = param ? Number(param) : NaN;
    if (Number.isFinite(kvm) && kvm >= 1 && kvm <= 500) {
      const value = Math.round(kvm);
      if (sizeRef.current) sizeRef.current.value = String(value);
      setSize(value);
      setSizeInput(value);
    }
    // Run once on mount; setSize is stable in the zustand store.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onFetch = async () => {
    if (loadingRef.current) return; // duplicate-submit guard
    setErrors({});
    setPriceError(false);
    const sz = Number(sizeRef.current?.value || 0);
    const fromPostcode = address.postcode || "";
    const result = initialCleaningSchema.safeParse({ size: sz, fromPostcode });
    if (!result.success) {
      const validationErrors: Record<string, string> = {};
      result.error.issues.forEach((err) => {
        validationErrors[err.path[0] as string] = err.message;
      });
      setErrors(validationErrors);
      return;
    }
    if (!startedRef.current) {
      startedRef.current = true;
      trackEvent("booking_start", { service: "Flyttstädning" });
    }
    loadingRef.current = true;
    setIsLoading(true);
    try {
      setSize(sz);
      await fetchCleaningPrices(process.env.NEXT_PUBLIC_API_KEY!);
      trackEvent("booking_step", {
        service: "Flyttstädning",
        step: "price_shown",
      });
      setVisible(true);
      setTimeout(() => detailsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    } catch {
      // Backend/price failure: keep entered data, show callback
      // fallback + retry, never a 0 kr price.
      trackEvent("booking_error", {
        service: "Flyttstädning",
        step: "price_fetch",
        error_type: "api_error",
      });
      setPriceError(true);
      setVisible(false);
    } finally {
      loadingRef.current = false;
      setIsLoading(false);
    }
  };

  return (
    <div className="pt-24 sm:pt-28">
      <header className="w-full lg:w-4/5 mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
        <h1 className="pb-3 sm:pb-4 text-2xl sm:text-3xl md:text-4xl text-primary-foreground leading-tight">
          Boka <span className="font-bold text-primary">Flyttstädning{ort ? ` i ${ort}` : ""}</span>
        </h1>
        <p className="text-foreground pb-3 sm:pb-4 text-base sm:text-lg max-w-2xl">
          Allt ingår i det fasta priset. Fast pris {withRut ? "efter RUT" : "före RUT"} för komplett flyttstädning enligt vår
          checklista. Fönsterputs och städmaterial ingår, och eventuella
          tillägg godkänns alltid av dig i förväg. 14 dagars
          besiktningsgaranti. Ring oss på{" "}
          <a href="tel:+46108085625" className="font-semibold text-teal-700">
            010-808 56 25
          </a>{" "}
          eller fyll i formuläret.
        </p>
      </header>

      <div className="w-full lg:w-4/5 mx-auto px-4 sm:px-6 flex flex-col items-center gap-4 sm:gap-6">
        <p className="text-sm font-semibold text-teal-800" aria-live="polite">{visible ? "Steg 2 av 2 – dina uppgifter" : "Steg 1 av 2 – yta och postnummer"}</p>
        {sizeInput > 0 && (
          <div className="flex flex-col items-center gap-2">
            <p className="rounded-full bg-[#e6f7f5] px-5 py-2 font-bold text-[#007a7b]">Ditt fasta pris: {new Intl.NumberFormat("sv-SE").format(calculateFlyttstadningPrice(sizeInput) * (withRut ? 1 : 2))} kr {withRut ? "efter RUT" : "före RUT"} · allt ingår · svar inom en arbetsdag</p>
            <div className="flex gap-2" role="group" aria-label="Pris med eller utan RUT">
              <button type="button" onClick={() => setWithRut(true)} aria-pressed={withRut} className={`rounded-full px-4 py-1.5 text-sm font-bold ${withRut ? "bg-[#007a7b] text-white" : "bg-white text-teal-800 border border-teal-700"}`}>Med RUT</button>
              <button type="button" onClick={() => setWithRut(false)} aria-pressed={!withRut} className={`rounded-full px-4 py-1.5 text-sm font-bold ${!withRut ? "bg-[#007a7b] text-white" : "bg-white text-teal-800 border border-teal-700"}`}>Utan RUT</button>
            </div>
          </div>
        )}
        <div className="w-full grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2">
          <div className="space-y-1">
            <label htmlFor="size" className="text-sm font-semibold">Bostadens yta (m²)</label>
            <Input
              id="size"
              ref={sizeRef}
              onChange={(e) => setSizeInput(Number(e.target.value) || 0)}
              defaultValue={size || ""}
              type="number"
              placeholder="Storlek (m²)"
              className={`w-full h-10 sm:h-11 text-sm sm:text-base ${
                errors.size ? "border-red-500" : ""
              }`}
            />
            {errors.size && (
              <p className="text-xs sm:text-sm text-red-500">{errors.size}</p>
            )}
          </div>
          <div className="space-y-1">
            <label htmlFor="postcode" className="text-sm font-semibold">Postnummer{address.postcode && cityFromPostcode(address.postcode) ? ` – ${cityFromPostcode(address.postcode)}` : ""}</label>
            <Input
              id="postcode"
              type="text"
              inputMode="numeric"
              autoComplete="postal-code"
              placeholder="Postnummer"
              className={`w-full h-10 sm:h-11 text-sm sm:text-base ${
                errors.fromPostcode ? "border-red-500" : ""
              }`}
              value={address.postcode ?? ""}
              onChange={(e) => {
                setAddress({ postcode: e.target.value });
                if (errors.fromPostcode) {
                  setErrors((prev) => {
                    const next = { ...prev };
                    delete next.fromPostcode;
                    return next;
                  });
                }
              }}
            />
            {errors.fromPostcode && (
              <p className="text-xs sm:text-sm text-red-500">
                {errors.fromPostcode}
              </p>
            )}
          </div>
        </div>

        {priceError && (
          <BookingFallback
            service="Flyttstädning"
            step="price_fetch"
            onRetry={onFetch}
          />
        )}

        <Button
          onClick={onFetch}
          className="text-white w-full sm:w-auto px-8 h-10 sm:h-11 text-sm sm:text-base"
          disabled={isLoading}
        >
          {isLoading ? "Laddar..." : "Fortsätt"}
        </Button>
      </div>

      <main ref={detailsRef} className="scroll-mt-24 w-full lg:w-4/5 mx-auto px-4 sm:px-6 mt-8 sm:mt-12 mb-16 sm:mb-24">
        {visible && (
          <div className="grid gap-6 sm:gap-8 grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px] max-w-full">
            <div className="space-y-6 sm:space-y-8 w-full min-w-0 pb-8">
              <section>
                <BookingDetailsCleaning withRut={withRut} />
              </section>
              <details className="lg:hidden w-full max-w-full">
                <summary className="cursor-pointer py-2 text-sm font-semibold text-teal-800">
                  Visa pris och vad som ingår
                </summary>
                <CleaningSummaryCard withRut={withRut} />
              </details>
            </div>
            <div className="hidden lg:block">
              <div className="sticky top-24">
                <CleaningSummaryCard withRut={withRut} />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default BokaFlyttstadningPage;
