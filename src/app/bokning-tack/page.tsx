import type { Metadata } from "next";
import BookingThanks from "@/components/BookingThanks";

export const metadata: Metadata = {
  title: {
    absolute: "Tack för din bokning | Swediana AB",
  },
  description:
    "Tack för din bokning hos Swediana AB. Vi har tagit emot din förfrågan och återkommer så snart som möjligt.",
  alternates: {
    canonical: "https://www.swediana.se/bokning-tack",
  },
  robots: { index: false, follow: false },
};

export default function BokningTackPage() {
  // No query params are read here on purpose: the redirect from the
  // booking forms carries no name/email/phone/date/order id (privacy),
  // and booking_complete/generate_lead already fired in the form after
  // confirmed backend success — reloading this page counts nothing.
  return <BookingThanks />;
}
