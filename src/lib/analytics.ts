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
