"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

/**
 * Global click tracking for phone and email links, mounted once in
 * src/app/layout.tsx. Covers every <a href="tel:..."> /
 * <a href="mailto:..."> on the site (nav, footer, landing pages,
 * kontakt, ...) without per-link handlers.
 *
 * Events (GA4 via gtag, consent-gated by Consent Mode):
 *   phone_click { phone_number, page_path }
 *   email_click { email_address, page_path }
 *
 * Note: the legacy dataLayer `click_phone` pushes in Nav/kontakt are
 * GTM-only diagnostics. Do not map them to a GA4 phone_click
 * conversion in GTM, or calls will double-count.
 */
export default function AnalyticsEvents() {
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
