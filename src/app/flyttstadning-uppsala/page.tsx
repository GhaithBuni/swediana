import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PriceCalculator from "@/components/PriceCalculator";
import {
  BreadcrumbSchema,
  FaqSchema,
  ServiceSchema,
} from "@/components/SeoSchema";

export const metadata: Metadata = {
  title: "Flyttstädning Uppsala – fast pris från 1 750 kr efter RUT",
  description:
    "Flyttstädning i Uppsala med fast pris efter RUT, komplett enligt checklista, fönsterputs och städmaterial ingår. 14 dagars besiktningsgaranti. Ring 010-808 56 25.",
  keywords: ["flyttstädning Uppsala", "flyttstäd Uppsala", "flyttstädning pris", "billig flyttstädning Uppsala", "flyttstädning garanti", "flyttstädning checklista", "vad ingår i flyttstädning", "slutstädning Uppsala"],
  alternates: { canonical: "https://www.swediana.se/flyttstadning-uppsala" },
  openGraph: {
    type: "website",
    locale: "sv_SE",
    url: "https://www.swediana.se/flyttstadning-uppsala",
    siteName: "Swediana",
    title: "Flyttstädning Uppsala – fast pris från 1 750 kr efter RUT | Swediana",
    description:
      "Fast pris för komplett flyttstädning enligt checklista. Fönsterputs och städmaterial ingår. 14 dagars besiktningsgaranti. Fast pris efter RUT i Uppsala och Stockholm.",
  },
};

const prices = [
  { size: "De första 60 kvm", perKvm: "35 kr/kvm", example: "60 kvm = 2 100 kr" },
  { size: "Därefter upp till 120 kvm", perKvm: "30 kr/kvm", example: "80 kvm = 2 700 kr" },
  { size: "Däröver (över 120 kvm)", perKvm: "28 kr/kvm", example: "150 kvm = 4 740 kr" },
];

const trustItems = ["ISO 9001", "ISO 14001", "ID06 på all personal", "F-skatt", "Ansvarsförsäkring"];

const checklist = [
  { room: "Kök", items: ["Spis, ugn och fläkt rengörs", "Kyl och frys rengörs in- och utvändigt", "Skåp och lådor rengörs in- och utvändigt", "Diskbänk, kakel och arbetsytor torkas av", "Golv dammsugs och våttorkas"] },
  { room: "Badrum", items: ["Dusch och badkar rengörs", "Toalett och handfat rengörs", "Speglar och badrumsglas putsas", "Kakel och fogar rengörs", "Golv dammsugs och våttorkas"] },
  { room: "Sovrum", items: ["Golv dammsugs och våttorkas", "Garderober rengörs in- och utvändigt", "Lister, dörrar och handtag torkas av", "Fönsterbrädor torkas av"] },
  { room: "Vardagsrum", items: ["Golv dammsugs och våttorkas", "Lister, dörrar och handtag torkas av", "Fönsterbrädor torkas av", "Element torkas av"] },
  { room: "Hall", items: ["Golv dammsugs och våttorkas", "Garderober rengörs in- och utvändigt", "Lister, dörrar och handtag torkas av"] },
  { room: "Fönster", items: ["Fönsterputs ingår i priset", "Fönster putsas in- och utvändigt", "Karmar och bågar torkas av"] },
  { room: "Vitvaror", items: ["Tvättmaskin och torktumlare rengörs", "Kyl och frys rengörs in- och utvändigt", "Ugn och spis rengörs", "Diskmaskin rengörs in- och utvändigt"] },
];

const included = [
  "Fönsterputs ingår i priset",
  "Tvättmaskin och torktumlare rengörs",
  "Badrumsglas och speglar putsas",
  "Kök, badrum och alla rum städas noggrant",
  "Städmaterial och utrustning ingår",
  "Eventuella tillägg godkänns alltid av dig i förväg",
];

const faqs = [
  { q: "Vad kostar flyttstädning i Uppsala?", a: "Priset efter RUT-avdrag räknas kumulativt: 35 kr/kvm för de första 60 kvm, därefter 30 kr/kvm upp till 120 kvm och 28 kr/kvm däröver. Minimipriset är 1 750 kr efter RUT. Exempel: 70 kvm = 2 400 kr och 150 kvm = 4 740 kr efter RUT." },
  { q: "Vad ingår i flyttstädningen?", a: "Allt ingår i det fasta priset: fönsterputs, städmaterial, persienner, extra badrum/toalett, inglasad duschhörna samt städning av balkong, förråd och garage. Inga tillval, inga dolda avgifter – du betalar aldrig mer än det fasta priset (vid kraftig nedsmutsning kan ett tillägg tillkomma, alltid godkänt av dig i förväg)." },
  { q: "Var kan jag se checklistan för flyttstädningen?", a: "Checklistan för flyttstädning finns längre upp på den här sidan, rum för rum: kök, badrum, sovrum, vardagsrum, hall, fönster och vitvaror. Vi städar enligt checklistan så att bostaden klarar besiktningen, och 14 dagars besiktningsgaranti gäller om något ändå får anmärkning." },
  { q: "Är er flyttstädning billig jämfört med andra i Uppsala?", a: "Vårt pris är fast och allt ingår – fönsterputs, persienner, extra badrum, balkong, förråd, garage och städmaterial – utan tillval eller dolda avgifter. Därför blir totalpriset ofta lägre än ett lägre startpris där tillägg tillkommer. 70 kvm kostar 2 400 kr efter RUT hos oss." },
  { q: "Ingår fönsterputs?", a: "Ja, fönsterputs ingår i priset för flyttstädning." },
  { q: "Vad innebär besiktningsgarantin?", a: "Garantin gäller i 14 dagar. Om besiktningen får anmärkningar på städningen kommer vi tillbaka och åtgärdar dem utan extra kostnad." },
  { q: "Hur gör jag om besiktningen får anmärkningar?", a: "Kontakta oss inom 14 dagar efter städtillfället, via telefon 010-808 56 25 eller e-post info@swediana.se, och beskriv anmärkningarna. Skicka gärna besiktningsprotokollet om du har ett. Vi bokar då en omstädning och åtgärdar anmärkningarna utan extra kostnad." },
  { q: "Hur betalar jag?", a: "Du betalar mot faktura efter utfört arbete. Priserna visas efter RUT-avdrag och förutsätter att du har RUT-utrymme kvar och uppfyller Skatteverkets villkor – vi ansöker om avdraget åt dig. Saknar du RUT-utrymme betalar du priset före RUT-avdrag." },
  { q: "Kan jag avboka?", a: "Ja, avbokning 24 timmar innan är inget problem." },
  { q: "Vilka områden städar ni i?", a: "Vi arbetar i Uppsala och Stockholm, alla tider inklusive helger. Vi talar svenska, engelska, arabiska och turkiska." },
];

function TrustLine({ className = "" }: { className?: string }) {
  return (
    <p className={className}>
      {trustItems.join(" · ")} ·{" "}
      <a href="https://www.reco.se/swediana-ab" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
        ★★★★☆ 4,3/5 på Reco (38 omdömen)
      </a>
    </p>
  );
}

export default function FlyttstadningUppsalaPage() {
  return (
    <div className="overflow-x-hidden">
      <ServiceSchema
        name="Flyttstädning i Uppsala"
        description="Flyttstädning i Uppsala med fast pris efter RUT. Komplett flyttstädning enligt checklista. Fönsterputs och städmaterial ingår. 14 dagars besiktningsgaranti."
        path="/flyttstadning-uppsala"
        areaServed={["Uppsala"]}
        priceFromSek={1750}
        priceNote="Minimipris efter RUT-avdrag; 70 kvm = 2 400 kr efter RUT."
      />
      <FaqSchema faqs={faqs} />
      <BreadcrumbSchema
        items={[{ name: "Flyttstädning Uppsala", path: "/flyttstadning-uppsala" }]}
      />
      <section className="bg-gradient-to-br from-[#007a7b] to-teal-600 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <h1 className="text-3xl sm:text-5xl font-bold leading-tight max-w-3xl">
            Flyttstädning i Uppsala – fast pris enligt checklista
          </h1>
          <p className="mt-6 text-base sm:text-xl max-w-3xl leading-relaxed">
            Fast pris från 1 750 kr efter RUT. Komplett flyttstädning enligt checklista. Fönsterputs och städmaterial
            ingår, inklusive tvättmaskin, torktumlare och badrumsglas.
            Eventuella tillägg godkänns alltid av dig i förväg. 14 dagars
            besiktningsgaranti och betala efter utfört arbete.
          </p>
          <p className="mt-4 inline-block rounded-full bg-white/15 px-4 py-2 text-sm sm:text-base font-semibold">Allt ingår i det fasta priset: fönsterputs, persienner, extra badrum, balkong, förråd, garage och städmaterial – inga tillval, inga dolda avgifter.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a href="#pris" className="inline-flex items-center justify-center rounded-full bg-[#28ebde] text-gray-900 px-8 py-4 font-bold shadow-lg hover:scale-105 transition">Räkna ut ditt pris</a>
            <a href="tel:+46108085625" className="inline-flex items-center justify-center rounded-full bg-white text-teal-700 px-8 py-4 font-bold shadow-lg hover:scale-105 transition">Ring 010-808 56 25</a>
          </div>
          <TrustLine className="mt-6 text-sm sm:text-base text-teal-50" />
        </div>
      </section>

      <section id="pris" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-14 scroll-mt-24">
        <PriceCalculator city="Uppsala" />
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-2xl sm:text-4xl font-bold">Pris för flyttstädning efter RUT</h2>
        <p className="mt-4 text-base sm:text-lg leading-relaxed max-w-3xl">
          Fast pris baserat på bostadens yta. Priset räknas kumulativt: 35 kr/kvm för de första
          60 kvm, därefter 30 kr/kvm upp till 120 kvm och 28 kr/kvm däröver. RUT-avdraget är
          redan avdraget i priserna nedan, och du betalar mot faktura efter utfört arbete.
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
          Minimipris 1 750 kr efter RUT (till exempel 50 kvm = 1 750 kr). Exempel: 70 kvm =
          2 400 kr, 80 kvm = 2 700 kr, 120 kvm = 3 900 kr efter RUT.
        </p>
      </section>

      <section className="bg-[#e6f7f5]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-4xl font-bold">
            Detta ingår i vår flyttstädning
          </h2>
          <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-base sm:text-lg">
            {included.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden className="text-teal-700 font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h3 className="mt-12 text-xl sm:text-3xl font-bold">Checklista – så städar vi varje rum</h3>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {checklist.map((group) => (
              <div key={group.room} className="rounded-2xl bg-white p-6 shadow">
                <h4 className="text-lg font-bold text-teal-800">{group.room}</h4>
                <ul className="mt-4 space-y-2 text-sm sm:text-base">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span aria-hidden className="text-teal-700 font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl bg-white p-6 sm:p-8 shadow">
            <h3 className="text-xl sm:text-2xl font-bold">14 dagars besiktningsgaranti – så fungerar reklamationen</h3>
            <ol className="mt-4 list-decimal space-y-3 pl-6 text-base sm:text-lg leading-relaxed">
              <li>
                Kontakta oss inom 14 dagar efter städtillfället om besiktningen får anmärkningar
                på städningen – ring{" "}
                <a href="tel:+46108085625" className="font-semibold text-teal-700 underline underline-offset-4">010-808 56 25</a>{" "}
                eller mejla info@swediana.se.
              </li>
              <li>Beskriv anmärkningarna och skicka gärna besiktningsprotokollet om du har ett.</li>
              <li>Vi bokar en omstädning och kommer tillbaka och åtgärdar anmärkningarna utan extra kostnad.</li>
            </ol>
          </div>

          <TrustLine className="mt-8 text-center text-sm sm:text-base font-semibold" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-2xl sm:text-4xl font-bold">Billig flyttstädning i Uppsala – fast pris utan dolda tillägg</h2>
        <p className="mt-4 text-base sm:text-lg leading-relaxed max-w-3xl">
          Letar du efter billig flyttstädning i Uppsala är totalpriset det som räknas. Hos Swediana
          ingår allt i det fasta priset från 1 750 kr efter RUT: fönsterputs, persienner, extra
          badrum och toalett, inglasad dusch, balkong, förråd, garage och städmaterial. Vi städar
          enligt en tydlig checklista rum för rum, du betalar mot faktura efter utfört arbete och
          14 dagars besiktningsgaranti ingår alltid. Räkna ut ditt pris direkt i kalkylatorn ovan
          eller <Link href="/boka-flyttstadning" className="font-semibold text-teal-700 underline underline-offset-4">boka flyttstädning</Link> – bokningen bekräftas direkt efter BankID-signering.
        </p>
        <p className="mt-4 text-base sm:text-lg leading-relaxed max-w-3xl">
          Vi utför även flyttstädning i <Link href="/flyttstadning-knivsta" className="font-semibold text-teal-700 underline underline-offset-4">Knivsta</Link> och <Link href="/flyttstadning-stockholm" className="font-semibold text-teal-700 underline underline-offset-4">Stockholm</Link> med samma fasta pris, checklista och besiktningsgaranti.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-2xl sm:text-4xl font-bold">Möt teamet bakom Swediana</h2>
        <p className="mt-4 text-base sm:text-lg leading-relaxed max-w-3xl">
          Vi är ett lokalt team som arbetar i Uppsala och Stockholm, alla tider inklusive helger.
          Vi talar svenska, engelska, arabiska och turkiska.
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
              sizes="(min-width: 640px) 50vw, 100vw"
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
            <details key={faq.q} className="rounded-xl border border-gray-200 p-5">
              <summary className="font-semibold cursor-pointer">{faq.q}</summary>
              <p className="mt-3 leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-br from-[#007a7b] to-teal-600 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 text-center">
          <h2 className="text-2xl sm:text-4xl font-bold">Boka din flyttstädning i Uppsala</h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Fast pris från 1 750 kr efter RUT, fönsterputs ingår och 14 dagars
            besiktningsgaranti. Betala efter utfört arbete.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/boka-flyttstadning" className="inline-flex items-center justify-center rounded-full bg-[#28ebde] text-gray-900 px-8 py-4 font-bold shadow-lg hover:scale-105 transition">Boka – bekräftas direkt efter BankID</Link>
            <a href="tel:+46108085625" className="inline-flex items-center justify-center rounded-full border-2 border-white px-8 py-4 font-bold hover:scale-105 transition">Ring 010-808 56 25</a>
          </div>
        </div>
      </section>
    </div>
  );
}
