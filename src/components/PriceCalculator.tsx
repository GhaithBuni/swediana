"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

/**
 * Fast pris för flyttstädning efter RUT-avdrag, kumulativ trappa:
 * - de första 60 kvm:        35 kr/kvm
 * - därefter upp till 120 kvm: 30 kr/kvm
 * - däröver:                 28 kr/kvm
 * - minimipris:              1 750 kr
 * Exempel: 60 kvm = 2 100 kr, 70 kvm = 2 400 kr, 150 kvm = 4 740 kr.
 * Priset avrundas till närmaste 10 kr.
 */
export function calculateFlyttstadningPrice(kvm: number): number {
  const firstTier = Math.min(kvm, 60) * 35;
  const secondTier = Math.min(Math.max(kvm - 60, 0), 60) * 30;
  const thirdTier = Math.max(kvm - 120, 0) * 28;
  const total = firstTier + secondTier + thirdTier;
  return Math.max(1750, Math.round(total / 10) * 10);
}

function tariffBreakdown(kvm: number): string {
  if (kvm <= 60) return `${kvm} kvm × 35 kr/kvm efter RUT`;
  if (kvm <= 120)
    return `60 kvm × 35 kr + ${kvm - 60} kvm × 30 kr efter RUT`;
  return `60 kvm × 35 kr + 60 kvm × 30 kr + ${kvm - 120} kvm × 28 kr efter RUT`;
}

function clampKvm(value: number): number {
  return Math.min(300, Math.max(20, Math.round(value)));
}

function fireCalculatorUse(kvm: number, price: number): void {
  if (typeof window === "undefined") return;
  const gtag = (
    window as unknown as {
      gtag?: (...args: unknown[]) => void;
    }
  ).gtag;
  if (typeof gtag === "function") {
    gtag("event", "calculator_use", { kvm, price });
  }
}

const priceFormatter = new Intl.NumberFormat("sv-SE");

export default function PriceCalculator({ city }: { city?: string }) {
  const [kvm, setKvm] = useState(70);
  const [input, setInput] = useState("70");
  const sliderId = useId();
  const inputId = useId();
  const interactedRef = useRef(false);

  const price = calculateFlyttstadningPrice(kvm);

  // Debounced GA4 event once the visitor actually uses the calculator
  // (not on page load).
  useEffect(() => {
    if (!interactedRef.current) return;
    const timeout = setTimeout(() => fireCalculatorUse(kvm, price), 800);
    return () => clearTimeout(timeout);
  }, [kvm, price]);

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
    <div className="rounded-2xl border-2 border-[#007a7b]/20 bg-white p-6 shadow-lg sm:p-8">
      <h2 className="text-2xl font-bold sm:text-3xl">
        Räkna ut ditt pris direkt
        {city ? ` – flyttstädning i ${city}` : ""}
      </h2>
      <p className="mt-3 text-base leading-relaxed sm:text-lg">
        Dra i reglaget eller skriv in bostadens yta så ser du det fasta priset
        direkt – efter RUT-avdrag, utan dolda tillägg.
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
          Fast pris efter RUT
        </p>
        <p className="mt-2 text-4xl font-bold text-[#007a7b] sm:text-5xl">
          {priceFormatter.format(price)} kr
        </p>
        <p className="mt-2 text-sm sm:text-base">
          {tariffBreakdown(kvm)}
          {calculateFlyttstadningPrice(kvm) <= 1750 && kvm * 35 < 1750
            ? " · Minimipris 1 750 kr gäller"
            : ""}
        </p>
        <p className="mt-1 text-xs text-gray-600 sm:text-sm">
          35 kr/kvm för de första 60 kvm, därefter 30 kr/kvm upp till 120 kvm
          och 28 kr/kvm däröver. Minimipris 1 750 kr efter RUT.
        </p>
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
        </ul>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <Link
          href={`/boka-flyttstadning?kvm=${kvm}`}
          onClick={() => fireCalculatorUse(kvm, price)}
          className="inline-flex items-center justify-center rounded-full bg-[#007a7b] px-8 py-4 font-bold text-white shadow-lg transition hover:scale-105"
        >
          Boka flyttstädning för {priceFormatter.format(price)} kr
        </Link>
        <a
          href="tel:+46108085625"
          className="inline-flex items-center justify-center rounded-full border-2 border-[#007a7b] px-8 py-4 font-bold text-teal-700 transition hover:scale-105"
        >
          Ring 010-808 56 25
        </a>
      </div>
      <p className="mt-4 text-sm text-gray-600">
        Priset gäller efter RUT-avdrag om du har RUT-utrymme kvar. Extra
        avgift endast om bostaden är mycket smutsig.
      </p>
    </div>
  );
}
