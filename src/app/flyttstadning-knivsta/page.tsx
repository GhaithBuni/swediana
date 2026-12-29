import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PriceCalculator from "@/components/PriceCalculator";
import {
  BreadcrumbSchema,
  FaqSchema,
  ServiceSchema,
} from "@/components/SeoSchema";

/**
 * Flyttstädning Knivsta — Swediana AB is based in Knivsta
 * (Emil Sjögrens väg 16A, 741 43 Knivsta), so this is the home-market
 * page, not a doorway copy of the Uppsala page: local base, Alsike and
 * the Knivsta–Uppsala corridor, same published tariff.
 */
export const metadata: Metadata = {
  title: "Flyttstädning Knivsta – fast pris från 1 750 kr efter RUT",
  description:
    "Flyttstädning i Knivsta och Alsike från lokala Swediana AB. Fast pris efter RUT. Fast pris för komplett flyttstädning enligt vår checklista. Fönsterputs och städmaterial ingår. 14 dagars besiktningsgaranti. Ring 010-808 56 25.",
  alternates: {
    canonical: "https://www.swediana.se/flyttstadning-knivsta",
  },
  openGraph: {
    type: "website",
    locale: "sv_SE",
    url: "https://www.swediana.se/flyttstadning-knivsta",
    siteName: "Swediana",
    title: "Flyttstädning Knivsta – fast pris från 1 750 kr efter RUT | Swediana",
    description:
      "Lokalt team baserat i Knivsta. Fast pris för komplett flyttstädning enligt checklista. Fönsterputs och städmaterial ingår. 14 dagars besiktningsgaranti.",
    images: [
      {
        url: "/og_image.png",
        width: 1200,
        height: 630,
        alt: "Swediana AB – flyttstädning i Knivsta",
      },
    ],
  },
};

const faqs = [
  {
    q: "Vad kostar flyttstädning i Knivsta?",
    a: "Samma fasta pris som i Uppsala, efter RUT-avdrag: 35 kr/kvm för de första 60 kvm, därefter 30 kr/kvm upp till 120 kvm och 28 kr/kvm däröver. Minimipriset är 1 750 kr efter RUT. Exempel: 70 kvm = 2 400 kr och 120 kvm = 3 900 kr efter RUT.",
  },
  {
    q: "Städar ni även i Alsike?",
    a: "Ja. Vi utgår från Knivsta och städar i hela Knivsta kommun, inklusive Alsike, och vidare mot Uppsala och Stockholm. Vi arbetar alla tider, även helger och månadsskiften.",
  },
  {
    q: "Ingår fönsterputs och vitvaror?",
    a: "Ja. Allt ingår i det fasta priset: fönsterputs, städmaterial, persienner, extra badrum/toalett, inglasad duschhörna samt städning av balkong, förråd och garage. Inga tillval, inga dolda avgifter – du betalar aldrig mer än det fasta priset (vid kraftig nedsmutsning kan ett tillägg tillkomma, alltid godkänt av dig i förväg).",
  },
  {
    q: "Vad innebär besiktningsgarantin?",
    a: "Garantin gäller i 14 dagar. Får besiktningen anmärkningar på städningen kommer vi tillbaka och åtgärdar dem utan extra kostnad.",
  },
  {
    q: "Hur bokar och betalar jag?",
    a: "Begär offert via formuläret eller ring 010-808 56 25, så svarar vi direkt med fast pris. Du betalar mot faktura efter utfört arbete, med RUT-avdraget redan avdraget om du har RUT-utrymme kvar. Avbokning 24 timmar innan är inget problem.",
  },
];

export default function FlyttstadningKnivstaPage() {
  return (
    <div className="overflow-x-hidden">
      <ServiceSchema
        name="Flyttstädning i Knivsta"
        description="Flyttstädning i Knivsta och Alsike med fast pris efter RUT. Fast pris för komplett flyttstädning enligt vår checklista. Fönsterputs och städmaterial ingår. 14 dagars besiktningsgaranti."
        path="/flyttstadning-knivsta"
        areaServed={["Knivsta", "Alsike", "Uppsala"]}
        priceFromSek={1750}
        priceNote="Minimipris efter RUT-avdrag; 70 kvm = 2 400 kr efter RUT."
      />
      <FaqSchema faqs={faqs} />
      <BreadcrumbSchema
        items={[{ name: "Flyttstädning Knivsta", path: "/flyttstadning-knivsta" }]}
      />

      <section className="bg-gradient-to-br from-[#007a7b] to-teal-600 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <h1 className="text-3xl sm:text-5xl font-bold leading-tight max-w-3xl">
            Flyttstädning i Knivsta – av teamet som bor här
          </h1>
          <p className="mt-6 text-base sm:text-xl max-w-3xl leading-relaxed">
            Swediana AB utgår från Emil Sjögrens väg i Knivsta. Fast pris från
            1 750 kr efter RUT. Fast pris för komplett flyttstädning enligt
            vår checklista. Fönsterputs och städmaterial ingår, inklusive
            tvättmaskin och torktumlare – och 14 dagars besiktningsgaranti.
          </p>
          <p className="mt-4 inline-block rounded-full bg-white/15 px-4 py-2 text-sm sm:text-base font-semibold">Allt ingår i det fasta priset: fönsterputs, persienner, extra badrum, balkong, förråd, garage och städmaterial – inga tillval, inga dolda avgifter.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link
              href="/boka-flyttstadning"
              className="inline-flex items-center justify-center rounded-full bg-[#28ebde] text-gray-900 px-8 py-4 font-bold shadow-lg hover:scale-105 transition"
            >
              Boka – svar inom en arbetsdag
            </Link>
            <a
              href="tel:+46108085625"
              className="inline-flex items-center justify-center rounded-full bg-white text-teal-700 px-8 py-4 font-bold shadow-lg hover:scale-105 transition"
            >
              Ring 010-808 56 25
            </a>
          </div>
          <p className="mt-6 text-sm sm:text-base text-teal-50">
            ISO 9001 och ISO 14001 · ID06 på all personal · Knivsta, Alsike,
            Uppsala och Stockholm ·{" "}
            <a
              href="https://www.reco.se/swediana-ab"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline underline-offset-4 hover:text-[#28ebde]"
            >
              ★★★★☆ 4,3/5 på Reco (38 omdömen)
            </a>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-14">
        <PriceCalculator city="Knivsta" />
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-2xl sm:text-4xl font-bold">
          Lokalt i Knivsta – nära till Alsike och Uppsala
        </h2>
        <p className="mt-4 text-base sm:text-lg leading-relaxed max-w-3xl">
          Eftersom vi själva utgår från Knivsta är vägen kort till bostäder i
          Knivsta och Alsike, och vi kör dagligen sträckan mot Uppsala för
          flyttstädning, flytthjälp och företagsstädning. Det gör det lättare
          att få en tid som passar din flytt – även vid månadsskiften och på
          helger, då besiktningarna oftast sker. Vi talar svenska, engelska,
          arabiska och turkiska.
        </p>
        <p className="mt-4 text-base sm:text-lg leading-relaxed max-w-3xl">
          Priset räknas kumulativt efter RUT: 35 kr/kvm för de första 60 kvm,
          därefter 30 kr/kvm upp till 120 kvm och 28 kr/kvm däröver, med
          minimipris 1 750 kr. En lägenhet på 70 kvm kostar alltså 2 400 kr
          efter RUT – med fönsterputs, tvättmaskin, torktumlare, badrumsglas
          och städmaterial inkluderat. Eventuella tillägg godkänns alltid av
          dig i förväg – du får aldrig en extra avgift du inte godkänt.
        </p>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <figure>
            <Image
              src="/images/team.jpg"
              alt="Swedianas team i företagets kläder"
              width={900}
              height={1200}
              loading="lazy"
              sizes="(min-width: 640px) 50vw, 100vw"
              className="w-full h-80 object-cover object-top rounded-2xl shadow"
            />
            <figcaption className="mt-3 text-sm sm:text-base text-gray-600">
              Samma lokala team som städar hemma hos dig i Knivsta.
            </figcaption>
          </figure>
          <figure>
            <Image
              src="/images/flytbil.jpg"
              alt="Swedianas flyttbil lastad med kartonger och möbler"
              width={900}
              height={1200}
              loading="lazy"
              sizes="(min-width: 640px) 50vw, 100vw"
              className="w-full h-80 object-cover rounded-2xl shadow"
            />
            <figcaption className="mt-3 text-sm sm:text-base text-gray-600">
              Behöver du även flytthjälp? Vi hjälper till med själva flytten.
            </figcaption>
          </figure>
        </div>
        <p className="mt-8 text-base sm:text-lg">
          Flyttar du i stället inom{" "}
          <Link
            href="/flyttstadning-uppsala"
            className="font-semibold text-teal-700 underline underline-offset-4"
          >
            Uppsala
          </Link>{" "}
          eller{" "}
          <Link
            href="/flyttstadning-stockholm"
            className="font-semibold text-teal-700 underline underline-offset-4"
          >
            Stockholm
          </Link>
          ? Samma pris och samma garanti gäller där.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-14">
        <h2 className="text-2xl sm:text-4xl font-bold">Vanliga frågor</h2>
        <div className="mt-8 space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="rounded-xl border border-gray-200 p-5"
            >
              <summary className="font-semibold cursor-pointer">{faq.q}</summary>
              <p className="mt-3 leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-12 flex flex-col sm:flex-row gap-4">
          <Link
            href="/boka-flyttstadning"
            className="inline-flex items-center justify-center rounded-full bg-[#007a7b] text-white px-8 py-4 font-bold shadow-lg hover:scale-105 transition"
          >
            Boka – svar inom en arbetsdag
          </Link>
          <a
            href="tel:+46108085625"
            className="inline-flex items-center justify-center rounded-full border-2 border-[#007a7b] text-teal-700 px-8 py-4 font-bold hover:scale-105 transition"
          >
            Ring 010-808 56 25
          </a>
        </div>
      </section>
    </div>
  );
}
