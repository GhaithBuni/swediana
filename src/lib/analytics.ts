// Thin helper to push events to the Google Tag Manager dataLayer.
// Never include personal data (name, email, phone, address, personnummer, etc.)
// in the objects passed here.

declare global {
  interface Window {
    dataLayer: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export type DataLayerEvent = {
  event: string;
  [key: string]: unknown;
};

/**
 * Push an event to window.dataLayer.
 * Safe to call from client components; no-ops during SSR.
 */
export function pushDataLayer(obj: DataLayerEvent): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(obj);
}

export type AnalyticsEventParams = Record<
  string,
  string | number | boolean | undefined
>;

/**
 * Send an event straight to GA4 via gtag.js (G-X6VVYMMNEC, loaded in
 * src/app/layout.tsx). Consent Mode already gates storage: with
 * analytics_storage/ad_storage denied the hit is sent cookieless and
 * modelled, and no Ads conversion cookie is set until the visitor
 * accepts in CookieConsent.
 *
 * Use this — not pushDataLayer — for the conversion events
 * (generate_lead, phone_click, email_click) so they reach GA4 even
 * if the GTM container (GTM-P4B23ZJP) has no GA4 event tags.
 * Do NOT also create GTM GA4 tags for these same event names, and do
 * not map the legacy dataLayer events (booking_complete, click_phone,
 * kontakt's dataLayer generate_lead) to the same GA4 conversions:
 * either would double-count.
 *
 * Never include personal data (name, email, phone of the customer,
 * address, personnummer) in params. The company's own phone number /
 * email address as link targets are fine.
 */
export function trackEvent(
  name: string,
  params: AnalyticsEventParams = {},
): void {
  if (typeof window === "undefined") return;
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", name, params);
      return;
    }
    // gtag.js not loaded yet (or blocked): queue in the same
    // arguments-style shape the gtag stub in layout.tsx uses, so
    // gtag.js processes it on load. This does not trigger GTM
    // custom-event triggers (no `event` key), so no double count.
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(
      ["event", name, params] as unknown as Record<string, unknown>,
    );
  } catch {
    // Analytics must never break the page.
  }
}
