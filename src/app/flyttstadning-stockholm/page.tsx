import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PriceCalculator from "@/components/PriceCalculator";

export const metadata: Metadata = {
  title: "Flyttstädning Stockholm – fast pris från 1 750 kr efter RUT",
  description:
    "Flyttstädning i Stockholm med fast pris efter RUT, allt ingår inklusive fönsterputs, tvättmaskin och torktumlare. 14 dagars besiktningsgaranti. Ring 010-808 56 25.",
  alternates: {
    canonical: "https://www.swediana.se/flyttstadning-stockholm",
  },
  openGraph: {
    type: "website",
    locale: "sv_SE",
    url: "https://www.swediana.se/flyttstadning-stockholm",
    siteName: "Swediana",
    title: "Flyttstädning Stockholm – fast pris från 1 750 kr efter RUT | Swediana",
    description:
      "Allt ingår, fönsterputs inkluderat och 14 dagars besiktningsgaranti. Fast pris efter RUT i Stockholm och Uppsala.",
  },
};

const prices = [
  { size: "De första 60 kvm", perKvm: "35 kr/kvm", example: "60 kvm = 2 100 kr" },
  { size: "Därefter upp till 120 kvm", perKvm: "30 kr/kvm", example: "80 kvm = 2 700 kr" },
  { size: "Däröver (över 120 kvm)", perKvm: "28 kr/kvm", example: "150 kvm = 4 740 kr" },
];

const included = [
  "Fönsterputs ingår i priset",
  "Tvättmaskin och torktumlare rengörs",
  "Badrumsglas och speglar putsas",
  "Kök, badrum och alla rum städas noggrant",
  "Städmaterial och utrustning ingår",
  "Inga dolda tillägg – extra avgift endast om bostaden är mycket smutsig",
];

const faqs = [
  {
    q: "Vad kostar flyttstädning i Stockholm?",
    a: "Priset efter RUT-avdrag räknas kumulativt: 35 kr/kvm för de första 60 kvm, därefter 30 kr/kvm upp till 120 kvm och 28 kr/kvm däröver. Minimipriset är 1 750 kr efter RUT. Exempel: 70 kvm = 2 400 kr och 150 kvm = 4 740 kr efter RUT.",
  },
  {
    q: "Ingår fönsterputs?",
    a: "Ja, fönsterputs ingår i priset för flyttstädning.",
  },
  {
    q: "Vad innebär besiktningsgarantin?",
    a: "Garantin gäller i 14 dagar. Om besiktningen får anmärkningar på städningen kommer vi tillbaka och åtgärdar dem utan extra kostnad.",
  },
  {
    q: "Hur betalar jag?",
    a: "Du betalar mot faktura efter utfört arbete, med RUT-avdraget redan avdraget om du har RUT-utrymme kvar.",
  },
  {
    q: "Kan jag avboka?",
    a: "Ja, avbokning 24 timmar innan är inget problem.",
  },
  {
    q: "Vilka områden städar ni i?",
    a: "Vi arbetar i Stockholm och Uppsala, alla tider inklusive helger. Vi talar svenska, engelska, arabiska och turkiska.",
  },
];

export default function FlyttstadningStockholmPage() {
  return (
    <div className="overflow-x-hidden">
      <section className="bg-gradient-to-br from-[#007a7b] to-teal-600 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <h1 className="text-3xl sm:text-5xl font-bold leading-tight max-w-3xl">
            Flyttstädning i Stockholm – fast pris, allt ingår
          </h1>
          <p className="mt-6 text-base sm:text-xl max-w-3xl leading-relaxed">
            Från 1 750 kr efter RUT. Fönsterputs, tvättmaskin, torktumlare och
            badrumsglas ingår – inga dolda tillägg. 14 dagars
            besiktningsgaranti.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link
              href="/boka-flyttstadning"
              className="inline-flex items-center justify-center rounded-full bg-[#28ebde] text-gray-900 px-8 py-4 font-bold shadow-lg hover:scale-105 transition"
            >
              Begär gratis offert
            </Link>
            <a
              href="tel:+46108085625"
              className="inline-flex items-center justify-center rounded-full bg-white text-teal-700 px-8 py-4 font-bold shadow-lg hover:scale-105 transition"
            >
              Ring 010-808 56 25
            </a>
          </div>
          <p className="mt-6 text-sm sm:text-base text-teal-50">
            ISO 9001 och ISO 14001 · ID06 på all personal · Stockholm och Uppsala ·
            <a
              href="https://www.reco.se/swediana-ab"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline underline-offset-4 hover:text-[#28ebde]"
            >
              4,3/5 på Reco (38 omdömen)
            </a>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-14">
        <PriceCalculator city="Stockholm" />
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-2xl sm:text-4xl font-bold">
          Pris för flyttstädning efter RUT
        </h2>
        <p className="mt-4 text-base sm:text-lg leading-relaxed max-w-3xl">
          Fast pris baserat på bostadens yta. Priset räknas kumulativt:
          35 kr/kvm för de första 60 kvm, därefter 30 kr/kvm upp till 120 kvm
          och 28 kr/kvm däröver. RUT-avdraget är redan avdraget i priserna
          nedan.
        </p>
        <div className="mt-8 overflow-x-auto">
          <table className="min-w-full border border-gray-300 text-left text-sm sm:text-base">
            <thead className="bg-gray-100">
              <tr>
                <th className="border p-3 font-semibold">Bostadens yta</th>
                <th className="border p-3 font-semibold">Pris efter RUT</th>
                <th className="border p-3 font-semibold">Exempel</th>
              </tr>
            </thead>
            <tbody>
              {prices.map((row) => (
                <tr key={row.size}>
                  <td className="border p-3">{row.size}</td>
                  <td className="border p-3 font-semibold">{row.perKvm}</td>
                  <td className="border p-3">{row.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm sm:text-base">
          Minimipris 1 750 kr efter RUT (till exempel 50 kvm = 1 750 kr).
          Exempel: 70 kvm = 2 400 kr, 120 kvm = 3 900 kr efter RUT.
        </p>
      </section>

      <section className="bg-[#e6f7f5]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-4xl font-bold">
            Allt ingår i vår flyttstädning
          </h2>
          <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-base sm:text-lg">
            {included.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden className="text-teal-700 font-bold">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10 rounded-2xl bg-white p-6 sm:p-8 shadow">
            <h3 className="text-xl sm:text-2xl font-bold">
              14 dagars besiktningsgaranti
            </h3>
            <p className="mt-3 text-base sm:text-lg leading-relaxed">
              Om besiktningen får anmärkningar på städningen kommer vi tillbaka
              och åtgärdar dem utan extra kostnad. Kontakta oss inom 14 dagar
              efter städtillfället.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-2xl sm:text-4xl font-bold">
          Möt teamet bakom Swediana
        </h2>
        <p className="mt-4 text-base sm:text-lg leading-relaxed max-w-3xl">
          Vi är ett lokalt team som arbetar i Stockholm och Uppsala, alla tider
          inklusive helger. Vi talar svenska, engelska, arabiska och turkiska.
        </p>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <figure>
            <Image
              src="/images/team.jpg"
              alt="Swedianas team i företagets kläder"
              width={900}
              height={1200}
              loading="lazy"
              className="w-full h-80 object-cover object-top rounded-2xl shadow"
            />
            <figcaption className="mt-3 text-sm sm:text-base text-gray-600">
              Swedianas team – samma personer som städar hemma hos dig.
            </figcaption>
          </figure>
          <figure>
            <Image
              src="/images/flytbil.jpg"
              alt="Swedianas flyttbil lastad med kartonger och möbler"
              width={900}
              height={1200}
              loading="lazy"
              className="w-full h-80 object-cover rounded-2xl shadow"
            />
            <figcaption className="mt-3 text-sm sm:text-base text-gray-600">
              Vår flyttbil lastad inför en flytt – vi hjälper även till med
              själva flytten.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14">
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
            Begär gratis offert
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
