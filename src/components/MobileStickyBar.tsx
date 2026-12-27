"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { getBookingTarget, hideStickyBar } from "@/lib/bookingRoute";

/**
 * Mobile-only sticky bottom bar: Ring oss / Få pris.
 *
 * - Hidden on lg+ screens (desktop already has the nav CTA).
 * - Hidden on booking/contact pages where it would cover form controls.
 * - z-40 keeps it under the cookie banner (z-[100]) and the nav (z-50),
 *   so consent choices are never blocked by the bar.
 * - Plain tel: anchor: AnalyticsEvents tracks phone_click once
 *   globally (no per-link legacy event handlers).
 * - Bottom padding respects the iPhone safe-area inset, and an in-flow
 *   spacer of the same height keeps the footer reachable.
 */
export default function MobileStickyBar() {
  const pathname = usePathname();
  if (hideStickyBar(pathname)) return null;

  const { priceHref } = getBookingTarget(pathname);

  return (
    <>
      {/* Spacer so page content/footer is not hidden behind the bar */}
      <div
        aria-hidden
        className="h-[calc(4.5rem+env(safe-area-inset-bottom))] lg:hidden"
      />
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-teal-900/10 bg-white/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)] lg:hidden">
        <div className="mx-auto flex max-w-xl gap-3 px-4 py-3">
          <a
            href="tel:+46108085625"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-[#007a7b] px-4 py-3 font-bold text-teal-700"
          >
            <Phone className="h-5 w-5" aria-hidden />
            Ring oss
          </a>
          <Link
            href={priceHref}
            className="inline-flex flex-1 items-center justify-center rounded-full bg-[#007a7b] px-4 py-3 font-bold text-white shadow-lg"
          >
            Få pris
          </Link>
        </div>
      </div>
    </>
  );
}
