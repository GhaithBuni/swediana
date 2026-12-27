"use client";

import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { trackEvent } from "@/lib/analytics";

/**
 * Fires the GA4 `generate_lead` conversion once on the thank-you page.
 *
 * All three booking forms redirect here after confirmed backend
 * success (router.replace in BookingDetails / BookingDetailsBygg /
 * BookingDetailsCleaning), so this single place covers:
 *   /boka-flyttstadning -> service=Flyttstäd  -> form_name=boka_flyttstadning
 *   /boka-flytthjalp    -> service=Flytthjälp -> form_name=boka_flytthjalp
 *   /boka-byggstad      -> service=Byggstäd   -> form_name=boka_byggstad
 *
 * This is the ONE generate_lead per booking form. Do not also fire
 * generate_lead on form submit, and do not map the legacy dataLayer
 * `booking_complete` event to a GA4 generate_lead conversion in GTM —
 * either would double-count every lead.
 *
 * Guards:
 * - No order/bookingId in the URL (direct visit, refresh of a shared
 *   link without params) -> no event.
 * - sessionStorage flag per order id -> refresh/back-button in the
 *   same tab session does not re-fire. (A new session revisiting the
 *   same URL would fire again; transaction_id lets GA4/Ads dedupe.)
 *
 * No personal data is sent: the name/email/phone/address that the
 * booking forms put in the redirect query string are NOT included.
 */
const FORM_NAME_BY_SERVICE: Record<string, string> = {
  "Flyttstäd": "boka_flyttstadning",
  "Flytthjälp": "boka_flytthjalp",
  "Byggstäd": "boka_byggstad",
};

export default function ThankYouConversion() {
  const params = useSearchParams();
  const fired = useRef(false);

  useEffect(() => {
    if (fired.current) return;

    const order = params.get("order") || params.get("bookingId") || "";
    if (!order || order === "undefined" || order === "null") return;

    const storageKey = `swediana_generate_lead_${order}`;
    try {
      if (window.sessionStorage.getItem(storageKey)) return;
      window.sessionStorage.setItem(storageKey, "1");
    } catch {
      // sessionStorage unavailable (private mode): fall through and
      // rely on the ref guard for this mount.
    }

    fired.current = true;
    const service = params.get("service") || "";
    trackEvent("generate_lead", {
      form_name: FORM_NAME_BY_SERVICE[service] ?? "bokning",
      service: service || undefined,
      transaction_id: order,
      page_path: window.location.pathname,
    });
  }, [params]);

  return null;
}
