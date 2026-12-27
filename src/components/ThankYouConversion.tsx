"use client";

/**
 * DEPRECATED — intentionally fires nothing.
 *
 * generate_lead + booking_complete now fire in the booking forms
 * themselves, immediately after confirmed backend success
 * (BookingDetails / BookingDetailsBygg / BookingDetailsCleaning),
 * deduped by transaction_id via trackEventOnce(). Firing again here
 * would double-count, and the thank-you URL no longer carries any
 * order id or personal data to key an event on (booking numbers are
 * sequential/guessable, so they must not go in URLs).
 *
 * Kept as a no-op so existing imports cannot double-count; safe to
 * delete the file once no page imports it.
 */
export default function ThankYouConversion() {
  return null;
}
