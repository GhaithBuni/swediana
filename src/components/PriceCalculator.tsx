"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";

/**
 * Fast pris för flyttstädning efter RUT-avdrag, kumulativ trappa:
 * - de första 60 kvm:        35 kr/kvm
 * - därefter upp till 120 kvm: 30 kr/kvm
 * - däröver:                 28 kr/kvm
 * - minimipris:              1 750 kr
 * Exempel: 50 kvm = 1 750 kr, 51 kvm = 1 785 kr, 60 kvm = 2 100 kr,
 * 70 kvm = 2 400 kr, 80 kvm = 2 700 kr, 100 kvm = 3 300 kr,
 * 120 kvm = 3 900 kr, 150 kvm = 4 740 kr, 200 kvm = 6 140 kr,
 * 300 kvm = 8 940 kr.
 * Exakt pris enligt trappan – ingen avrundning.
 */
export function calculateFlyttstadningPrice(kvm: number): number {
  const firstTier = Math.min(kvm, 60) * 35;
  const secondTier = Math.min(Math.max(kvm - 60, 0), 60) * 30;
  const thirdTier = Math.max(kvm - 120, 0) * 28;
  const total = firstTier + secondTier + thirdTier;
  return Math.max(1750, total);
}

function tariffBreakdown(kvm: number, withRut: boolean): string {
  const m = withRut ? 1 : 2;
  const suffix = withRut ? "efter RUT" : "före RUT";
  if (kvm <= 60) return `${kvm} kvm × ${35 * m} kr/kvm ${suffix}`;
  if (kvm <= 120)
    return `60 kvm × ${35 * m} kr + ${kvm - 60} kvm × ${30 * m} kr ${suffix}`;
  return `60 kvm × ${35 * m} kr + 60 kvm × ${30 * m} kr + ${kvm - 120} kvm × ${28 * m} kr ${suffix}`;
}

function clampKvm(value: number): number {
  return Math.min(300, Math.max(20, Math.round(value)));
}

// Dedupe: the debounced slider event and the CTA click can describe
// the same calculation; send each kvm/price/city combo once per 2 s.
let lastCalculatorUse = { key: "", at: 0 };
function fireCalculatorUse(kvm: number, price: number, city?: string): void {
  const key = `${kvm}|${price}|${city ?? ""}`;
  const now = Date.now();
  if (lastCalculatorUse.key === key && now - lastCalculatorUse.at < 2000) {
    return;
  }
  lastCalculatorUse = { key, at: now };
  trackEvent("calculator_use", {
    service: "Flyttstädning",
    city,
    property_size: kvm,
    value: price,
    currency: "SEK",
  });
}

const priceFormatter = new Intl.NumberFormat("sv-SE");

export default function PriceCalculator({ city }: { city?: string }) {
  const [kvm, setKvm] = useState(70);
  const [input, setInput] = useState("70");
  const [withRut, setWithRut] = useState(true);
  const sliderId = useId();
  const inputId = useId();
  const interactedRef = useRef(false);

  const price = calculateFlyttstadningPrice(kvm);
  const displayPrice = withRut ? price : price * 2;

  // Debounced GA4 event once the visitor actually uses the calculator
  // (not on page load).
  useEffect(() => {
    if (!interactedRef.current) return;
    const timeout = setTimeout(() => fireCalculatorUse(kvm, price, city), 800);
    return () => clearTimeout(timeout);
  }, [kvm, price, city]);

  const updateKvm = (value: number) => {
    interactedRef.current = true;
    const clamped = clampKvm(value);
    setKvm(clamped);
    setInput(String(clamped));
  };

  const onNumberChange = (value: string) => {
    interactedRef.current = true;
    setInput(value);
    const parsed = Number(value);
    if (Number.isFinite(parsed) && parsed > 0) {
      setKvm(clampKvm(parsed));
    }
  };

  return (
    <div className="scroll-mb-28 rounded-2xl border-2 border-[#007a7b]/20 bg-white p-6 pb-24 shadow-lg sm:p-8 lg:pb-8">
      <h2 className="text-2xl font-bold sm:text-3xl">
        Räkna ut ditt pris direkt
        {city ? ` – flyttstädning i ${city}` : ""}
      </h2>
      <p className="mt-3 text-base leading-relaxed sm:text-lg">
        Dra i reglaget eller skriv in bostadens yta så ser du det fasta priset
        direkt – {withRut ? "efter RUT-avdrag" : "före RUT-avdrag"}. Fast pris för komplett flyttstädning enligt
        vår checklista. Fönsterputs och städmaterial ingår. Eventuella tillägg
        godkänns alltid av dig i förväg.
      </p>

      <div className="mt-8 grid grid-cols-1 items-end gap-6 sm:grid-cols-[1fr_auto]">
        <div>
          <label
            htmlFor={sliderId}
            className="text-sm font-semibold sm:text-base"
          >
            Bostadens yta
          </label>
          <input
            id={sliderId}
            type="range"
            min={20}
            max={300}
            step={1}
            value={kvm}
            onChange={(e) => updateKvm(Number(e.target.value))}
            className="mt-3 w-full accent-[#007a7b]"
          />
          <div
            aria-hidden
            className="mt-1 flex justify-between text-xs text-gray-500 sm:text-sm"
          >
            <span>20 kvm</span>
            <span>300 kvm</span>
          </div>
        </div>

        <div>
          <label
            htmlFor={inputId}
            className="text-sm font-semibold sm:text-base"
          >
            Yta (kvm)
          </label>
          <input
            id={inputId}
            type="number"
            inputMode="numeric"
            min={20}
            max={300}
            step={1}
            value={input}
            onChange={(e) => onNumberChange(e.target.value)}
            onBlur={() => setInput(String(kvm))}
            className="mt-2 w-28 rounded-xl border-2 border-[#007a7b]/30 px-4 py-3 text-lg font-bold focus:border-[#007a7b] focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-8 rounded-2xl bg-[#e6f7f5] p-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-teal-800">
          {withRut ? "Fast pris efter RUT" : "Fast pris före RUT"}
        </p>
        <p className="mt-2 text-4xl font-bold text-[#007a7b] sm:text-5xl">
          {priceFormatter.format(displayPrice)} kr
        </p>
        <p className="mt-2 text-sm sm:text-base">
          {tariffBreakdown(kvm, withRut)}
          {calculateFlyttstadningPrice(kvm) <= 1750 && kvm * 35 < 1750
            ? ` · Minimipris ${withRut ? "1 750" : "3 500"} kr gäller`
            : ""}
        </p>
        <p className="mt-1 text-xs text-gray-600 sm:text-sm">
          {withRut
            ? "35 kr/kvm för de första 60 kvm, därefter 30 kr/kvm upp till 120 kvm och 28 kr/kvm däröver. Minimipris 1 750 kr efter RUT."
            : "70 kr/kvm för de första 60 kvm, därefter 60 kr/kvm upp till 120 kvm och 56 kr/kvm däröver. Minimipris 3 500 kr före RUT."}
        </p>
        <p className="mt-3 font-semibold text-teal-900">Allt ingår i det fasta priset: fönsterputs, persienner, extra badrum/toalett, inglasad dusch, balkong, förråd, garage och städmaterial. Inga tillval, inga dolda avgifter.</p>
        <div className="mt-4 flex justify-center gap-2" role="group" aria-label="Pris med eller utan RUT">
          <button type="button" onClick={() => setWithRut(true)} aria-pressed={withRut} className={`rounded-full px-4 py-2 text-sm font-bold ${withRut ? "bg-[#007a7b] text-white" : "bg-white text-teal-800 border border-teal-700"}`}>Med RUT</button>
          <button type="button" onClick={() => setWithRut(false)} aria-pressed={!withRut} className={`rounded-full px-4 py-2 text-sm font-bold ${!withRut ? "bg-[#007a7b] text-white" : "bg-white text-teal-800 border border-teal-700"}`}>Utan RUT</button>
        </div>
        <ul className="mt-4 flex flex-col items-center justify-center gap-2 text-base font-semibold sm:flex-row sm:gap-6">
          <li>
            <span aria-hidden className="text-teal-700">
              ✓{" "}
            </span>
            Fönsterputs ingår
          </li>
          <li>
            <span aria-hidden className="text-teal-700">
              ✓{" "}
            </span>
            14 dagars besiktningsgaranti
          </li>
          <li>
            <span aria-hidden className="text-teal-700">
              ✓{" "}
            </span>
            Betala efter utfört arbete
          </li>
        </ul>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <Link
          href={`/boka-flyttstadning?kvm=${kvm}&rut=${withRut ? 1 : 0}${city ? `&ort=${encodeURIComponent(city)}` : ""}`}
          onClick={() => fireCalculatorUse(kvm, price, city)}
          className="inline-flex items-center justify-center rounded-full bg-[#007a7b] px-8 py-4 font-bold text-white shadow-lg transition hover:scale-105"
        >
          Boka – bekräftas direkt efter BankID · {priceFormatter.format(displayPrice)} kr {withRut ? "efter RUT" : "före RUT"}
        </Link>
      </div>
      <p className="mt-4 text-sm sm:text-base">
        Vill du prata först?{" "}
        <a
          href="tel:+46108085625"
          className="font-semibold text-teal-700 underline underline-offset-4"
        >
          Ring 010-808 56 25
        </a>
      </p>
      {Number(input) > 300 && (
        <p className="mt-4 text-sm font-semibold text-teal-800">
          Bostad över 300 kvm? Priset ovan gäller för 300 kvm – ring oss på
          010-808 56 25 så räknar vi fram ditt exakta pris enligt samma
          trappa.
        </p>
      )}
      <p className="mt-4 text-sm text-gray-600">
        {withRut
          ? "Priset gäller efter RUT-avdrag, förutsatt att du har RUT-utrymme kvar och uppfyller Skatteverkets villkor. Saknar du RUT-utrymme betalar du priset före RUT-avdrag – välj Utan RUT ovan."
          : "Priset visas före RUT-avdrag, alltså utan skattereduktion. Har du RUT-utrymme kvar betalar du hälften – välj Med RUT ovan."} Eventuella tillägg – till exempel vid kraftig
        nedsmutsning – godkänns alltid av dig i förväg Osäker?{" "}
        <Link href="/offert" className="font-semibold text-teal-700 underline">
          Få gratis offert
        </Link>{" "}
        – kostnadsfritt och utan förbindelser. Personnummer behövs först vid
        bokning, för faktura och RUT-avdrag.
      </p>
    </div>
  );
}
