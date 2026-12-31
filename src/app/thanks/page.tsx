import type { Metadata } from "next";
import BookingThanks from "@/components/BookingThanks";

export const metadata: Metadata = {
  title: {
    absolute: "Tack för din bokning | Swediana AB",
  },
  description:
    "Tack för din bokning hos Swediana AB. Din bokning är bekräftad direkt efter BankID-signering.",
  alternates: {
    canonical: "https://www.swediana.se/thanks",
  },
};

export default function ThanksForBookingPage() {
  return <BookingThanks />;
}
