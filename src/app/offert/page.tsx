import type { Metadata } from "next";
import QuoteForm from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: {
    absolute: "Få gratis offert – flyttstädning & flytthjälp | Swediana AB",
  },
  description:
    "Få en kostnadsfri offert på flyttstädning, flytthjälp eller byggstädning i Uppsala och Stockholm. Kostnadsfritt och utan förbindelser. Inget personnummer krävs. Ring 010-808 56 25.",
  alternates: {
    canonical: "https://www.swediana.se/offert",
  },
};

export default function OffertPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-20 pt-28 sm:px-6">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold sm:text-4xl">
          Få gratis offert
        </h1>
        <p className="mt-3 text-base leading-relaxed sm:text-lg">
          Berätta kort vad du behöver hjälp med så återkommer vi med ett
          fast pris. Kostnadsfritt och utan förbindelser. Inget
          personnummer krävs.
        </p>
        <p className="mt-2 text-sm text-gray-600">
          Flyttstädning från 1 750 kr efter RUT · Fönsterputs ingår ·
          14 dagars besiktningsgaranti
        </p>
      </header>
      <QuoteForm />
    </div>
  );
}
