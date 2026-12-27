import type { Metadata } from "next";
import { Suspense } from "react";
import BookingThanks from "@/components/BookingThanks";
import ThankYouConversion from "@/components/ThankYouConversion";

export const metadata: Metadata = {
  title: {
    absolute: "Tack för din bokning | Swediana AB",
  },
  description:
    "Tack för din bokning hos Swediana AB. Vi har tagit emot din förfrågan och återkommer så snart som möjligt.",
  alternates: {
    canonical: "https://www.swediana.se/bokning-tack",
  },
};

export default function BokningTackPage() {
  return (
    <>
      {/* GA4 generate_lead, once per booking (see ThankYouConversion) */}
      <Suspense fallback={null}>
        <ThankYouConversion />
      </Suspense>
      <BookingThanks />
    </>
  );
}
