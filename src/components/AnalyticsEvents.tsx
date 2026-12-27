"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/analytics";

/**
 * Global analytics, mounted once in src/app/layout.tsx:
 *
 * 1. phone_click / email_click for every <a href="tel:..."> /
 *    <a href="mailto:..."> on the site — the single source for these
 *    events (no per-link handlers anywhere; legacy click_phone is gone).
 *    Only the company's own number/address are sent, never customer PII.
 *
 * 2. view_service on service landing pages (once per pathname).
 */
const SERVICE_BY_PATH: Record<string, { service: string; city?: string }> = {
  "/flyttstadning-uppsala": { service: "Flyttstädning", city: "Uppsala" },
  "/flyttstadning-stockholm": { service: "Flyttstädning", city: "Stockholm" },
  "/flytthjalpinfo": { service: "Flytthjälp" },
  "/uppsalaflytt": { service: "Flytthjälp", city: "Uppsala" },
  "/byggstadinfo": { service: "Byggstädning" },
  "/foretagstad": { service: "Företagsstädning" },
  "/fonsterputs": { service: "Fönsterputs" },
  "/offert": { service: "Offert" },
};

export default function AnalyticsEvents() {
  const pathname = usePathname();
  const lastViewed = useRef<string>("");

  useEffect(() => {
    if (!pathname || lastViewed.current === pathname) return;
    const match = SERVICE_BY_PATH[pathname];
    if (!match) return;
    lastViewed.current = pathname;
    trackEvent("view_service", {
      service: match.service,
      city: match.city,
      page_path: pathname,
    });
  }, [pathname]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as Element | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href") ?? "";
      const lower = href.toLowerCase();
      const page_path = window.location.pathname;

      if (lower.startsWith("tel:")) {
        trackEvent("phone_click", {
          phone_number: decodeURIComponent(href.slice(4)).trim(),
          page_path,
        });
      } else if (lower.startsWith("mailto:")) {
        trackEvent("email_click", {
          // Strip any ?subject=... part.
          email_address: decodeURIComponent(href.slice(7).split("?")[0]).trim(),
          page_path,
        });
      }
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
