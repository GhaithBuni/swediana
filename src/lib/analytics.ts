// Unified analytics for swediana.se.
//
// ONE canonical event set, sent to GA4 (G-BVQYHZRKRE) via gtag.js
// through trackEvent()/trackEventOnce() below. GTM (GTM-P4B23ZJP) must
// NOT also fire GA4 tags for these event names, or every conversion
// double-counts. Legacy names (click_phone, contact_form_submit) are
// removed from the code; do not recreate them in GTM.
//
// Canonical events:
//   view_service      { service, city?, page_path }
//   calculator_use    { service, city?, property_size, value, currency }
//   booking_start     { service }
//   booking_step      { service, step }
//   booking_error     { service, step, error_type? }   (never PII/messages)
//   booking_complete  { service, booking_id, transaction_id, value,
//                       currency: "SEK", city?, property_size? }
//                       — only after confirmed backend success
//   generate_lead     { form_name, service?, transaction_id?, value?,
//                       currency?, city?, property_size? } — once per lead
//   phone_click       { phone_number, page_path }  (company number only)
//   email_click       { email_address, page_path } (company address only)
//   callback_request  { service, step?, form_name }
//
// Consent Mode (layout.tsx + CookieConsent) gates storage: with
// analytics_storage/ad_storage denied, hits are cookieless/modelled and
// no Ads conversion cookie is set until the visitor accepts.
//
// NEVER pass personal data (customer name, email, phone, address,
// postcode, date, personnummer, message) in params. sanitize() below
// drops known PII keys as a safety net, but callers must not rely on it.

declare global {
  interface Window {
    dataLayer: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export type AnalyticsEventParams = Record<
  string,
  string | number | boolean | undefined
>;

const PII_KEYS = new Set([
  "name", "email", "phone", "telefon", "address", "addressStreet",
  "adress", "postcode", "postnummer", "postalcode", "date", "datum",
  "pnr", "personalNumber", "personnummer", "message", "subject",
]);

function sanitize(params: AnalyticsEventParams): AnalyticsEventParams {
  const clean: AnalyticsEventParams = {};
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === "") continue;
    if (PII_KEYS.has(key)) continue;
    clean[key] = value;
  }
  return clean;
}

/**
 * Push a non-GA4 event to the GTM dataLayer. Reserved for
 * consent_updated (CookieConsent) as a GTM trigger. Do not use this
 * for the canonical GA4 events above — use trackEvent().
 */
export function pushDataLayer(obj: {
  event: string;
  [key: string]: unknown;
}): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(obj);
}

/** Send one canonical event to GA4 via gtag.js. No-ops during SSR. */
export function trackEvent(
  name: string,
  params: AnalyticsEventParams = {},
): void {
  if (typeof window === "undefined") return;
  try {
    const clean = sanitize(params);
    if (typeof window.gtag === "function") {
      window.gtag("event", name, clean);
      return;
    }
    // gtag.js not loaded yet (or blocked): queue in the arguments-style
    // shape the gtag stub in layout.tsx uses, so gtag.js processes it
    // on load. No `event` key, so GTM custom-event triggers do not
    // also fire it (no double count).
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(
      ["event", name, clean] as unknown as Record<string, unknown>,
    );
  } catch {
    // Analytics must never break the page.
  }
}

/**
 * trackEvent with a per-session dedupe guard (sessionStorage).
 * Use for booking_complete / generate_lead keyed by transaction id so
 * a remount, back-button or thank-you reload cannot double-count.
 * (A brand-new session could re-fire; transaction_id lets GA4/Google
 * Ads dedupe server-side.)
 */
export function trackEventOnce(
  dedupeKey: string,
  name: string,
  params: AnalyticsEventParams = {},
): void {
  if (typeof window === "undefined") return;
  const storageKey = `swediana_event_${dedupeKey}`;
  try {
    if (window.sessionStorage.getItem(storageKey)) return;
    window.sessionStorage.setItem(storageKey, "1");
  } catch {
    // sessionStorage unavailable (private mode): fire anyway; the
    // caller's own ref guard is the remaining protection.
  }
  trackEvent(name, params);
}

/**
 * Coarse city from a Swedish postcode, for analytics only.
 * Returns undefined when unsure — never send the postcode itself.
 */
export function cityFromPostcode(
  postcode?: string | null,
): string | undefined {
  const digits = String(postcode ?? "").replace(/\D/g, "");
  if (digits.length < 3) return undefined;
  if (digits.startsWith("741")) return "Knivsta";
  if (digits.startsWith("75")) return "Uppsala";
  if (digits.startsWith("72")) return "Västerås";
  const prefix = Number(digits.slice(0, 2));
  if (prefix >= 10 && prefix <= 19) return "Stockholm";
  return undefined;
}

/** Idempotency key for one booking attempt (reused across its retries). */
export function newIdempotencyKey(): string {
  try {
    if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
      return crypto.randomUUID();
    }
  } catch {
    // fall through
  }
  return `sw-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
}
