import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Integritetspolicy | Swediana AB",
  },
  description:
    "Läs Swediana AB:s integritetspolicy om hur vi behandlar personuppgifter, cookies och dina rättigheter enligt GDPR.",
  alternates: {
    canonical: "https://www.swediana.se/integritetspolicy",
  },
};

export default function IntegritetspolicyPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#0c8a84] to-[#0a6f6a] overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative z-10">
          <h1 className="mx-auto max-w-3xl text-center text-3xl sm:text-5xl md:text-6xl font-bold text-white leading-tight tracking-tight">
            Integritetspolicy
          </h1>
          <p className="mx-auto max-w-2xl text-center text-white/90 mt-4 text-lg md:text-xl">
            Så här behandlar Swediana AB dina personuppgifter.
          </p>
        </div>
      </section>

      {/* Content */}
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 -mt-12 md:-mt-16 pb-20">
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-10 md:p-12">
          <p className="text-sm text-[#3f3f3f]/70 mb-10">
            <strong>Senast uppdaterad: 14 augusti 2026</strong>
          </p>

          <div className="prose prose-slate max-w-none">
            <p className="text-[#3f3f3f] leading-relaxed">
              På <strong>Swediana AB</strong> värnar vi om din integritet. När
              du kontaktar oss, bokar en tjänst eller anlitar oss behandlar vi
              personuppgifter för att kunna leverera våra tjänster på ett
              säkert, korrekt och smidigt sätt.
            </p>

            <p className="text-[#3f3f3f] leading-relaxed">
              Vi behandlar dina personuppgifter i enlighet med tillämplig
              dataskyddslagstiftning, inklusive EU:s dataskyddsförordning
              (GDPR).
            </p>

            <section className="mt-10">
              <h2 className="text-2xl font-bold text-[#3f3f3f] mb-4">
                1. Personuppgiftsansvarig
              </h2>
              <div className="text-[#3f3f3f] leading-relaxed">
                <p>
                  <strong>Swediana AB</strong>
                  <br />
                  Organisationsnummer: <strong>559518-0620</strong>
                  <br />
                  E-post:{" "}
                  <a
                    href="mailto:info@swediana.se"
                    className="font-medium text-[#007a7b] hover:text-[#0c8a84] underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a7b] rounded"
                  >
                    info@swediana.se
                  </a>
                  <br />
                  Telefon:{" "}
                  <a
                    href="tel:0108085625"
                    className="font-medium text-[#007a7b] hover:text-[#0c8a84] underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a7b] rounded"
                  >
                    010-808 56 25
                  </a>
                </p>
                <p>
                  Swediana AB är personuppgiftsansvarig för den behandling av
                  personuppgifter som beskrivs i denna integritetspolicy.
                </p>
              </div>
            </section>

            <section className="mt-10">
              <h2 className="text-2xl font-bold text-[#3f3f3f] mb-4">
                2. Vilka personuppgifter samlar vi in?
              </h2>
              <p className="text-[#3f3f3f] leading-relaxed">
                Beroende på vilken tjänst du använder och hur du kontaktar oss
                kan vi samla in och behandla:
              </p>
              <ul className="list-disc pl-6 space-y-1 text-[#3f3f3f]">
                <li>Namn</li>
                <li>Personnummer</li>
                <li>Telefonnummer</li>
                <li>E-postadress</li>
                <li>Adress och andra uppgifter som behövs för uppdraget</li>
                <li>Faktureringsuppgifter</li>
                <li>
                  Kommunikationshistorik och uppgifter som du lämnar till oss i
                  samband med kontakt eller bokning
                </li>
              </ul>
              <p className="text-[#3f3f3f] leading-relaxed">
                Personuppgifter kan samlas in genom exempelvis kontaktformulär,
                e-post, telefon, bokningssystem och avtalsformulär.
              </p>
              <p className="text-[#3f3f3f] leading-relaxed">
                Vi försöker alltid begränsa insamlingen till de uppgifter som
                behövs för det aktuella ändamålet.
              </p>
            </section>

            <section className="mt-10">
              <h2 className="text-2xl font-bold text-[#3f3f3f] mb-4">
                3. Varför behandlar vi dina personuppgifter?
              </h2>
              <p className="text-[#3f3f3f] leading-relaxed">
                Vi behandlar personuppgifter för att kunna:
              </p>
              <ul className="list-disc pl-6 space-y-1 text-[#3f3f3f]">
                <li>Hantera och administrera bokningar</li>
                <li>Planera och genomföra våra uppdrag</li>
                <li>Kontakta dig inför eller efter ett uppdrag</li>
                <li>Skicka offerter och fakturor</li>
                <li>Identifiera dig som kund när det behövs</li>
                <li>
                  Hantera RUT-avdrag och annan administration gentemot
                  myndigheter
                </li>
                <li>
                  Uppfylla skyldigheter enligt lag, exempelvis
                  bokföringsregler
                </li>
                <li>Hantera frågor, reklamationer och annan kundkommunikation</li>
              </ul>
              <p className="text-[#3f3f3f] leading-relaxed">
                Vi använder inte dina personuppgifter för andra ändamål än de
                som är relevanta för vår verksamhet och den tjänst du har
                kontaktat oss om.
              </p>
            </section>

            <section className="mt-10">
              <h2 className="text-2xl font-bold text-[#3f3f3f] mb-4">
                4. Behandling av personnummer
              </h2>
              <p className="text-[#3f3f3f] leading-relaxed">
                Personnummer är en särskilt skyddsvärd personuppgift och
                behandlas därför endast när det är nödvändigt och tillåtet.
              </p>
              <p className="text-[#3f3f3f] leading-relaxed">
                Exempelvis kan personnummer behöva behandlas i samband med:
              </p>
              <ul className="list-disc pl-6 space-y-1 text-[#3f3f3f]">
                <li>RUT-avdrag</li>
                <li>Fakturering och kundadministration</li>
                <li>
                  Identifiering när det krävs för att kunna genomföra tjänsten
                  eller uppfylla en rättslig skyldighet
                </li>
              </ul>
              <p className="text-[#3f3f3f] leading-relaxed">
                Åtkomsten till personnummer och andra känsliga kunduppgifter är
                begränsad till personer och system som behöver uppgifterna för
                sitt arbete.
              </p>
            </section>

            <section className="mt-10">
              <h2 className="text-2xl font-bold text-[#3f3f3f] mb-4">
                5. Rättslig grund
              </h2>
              <p className="text-[#3f3f3f] leading-relaxed">
                Vi behandlar personuppgifter med stöd av en eller flera av
                följande rättsliga grunder enligt GDPR:
              </p>
              <div className="space-y-4 mt-4">
                <div>
                  <h3 className="font-semibold text-[#3f3f3f]">
                    Fullgörande av avtal
                  </h3>
                  <p className="text-[#3f3f3f] leading-relaxed">
                    När behandlingen behövs för att kunna hantera din bokning,
                    leverera en tjänst eller uppfylla våra skyldigheter enligt
                    ett avtal med dig.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-[#3f3f3f]">
                    Rättslig skyldighet
                  </h3>
                  <p className="text-[#3f3f3f] leading-relaxed">
                    När vi behöver behandla uppgifter för att uppfylla krav
                    enligt lag, exempelvis bokförings- eller skatteregler.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-[#3f3f3f]">Samtycke</h3>
                  <p className="text-[#3f3f3f] leading-relaxed">
                    När behandlingen kräver ditt samtycke använder vi
                    uppgifterna först efter att du har lämnat ett sådant
                    samtycke. Du kan när som helst återkalla ett samtycke.
                  </p>
                </div>
              </div>
            </section>

            <section className="mt-10">
              <h2 className="text-2xl font-bold text-[#3f3f3f] mb-4">
                6. Hur länge sparar vi dina personuppgifter?
              </h2>
              <p className="text-[#3f3f3f] leading-relaxed">
                Vi sparar personuppgifter så länge de behövs för det ändamål de
                samlades in för eller så länge vi är skyldiga att göra det
                enligt lag.
              </p>
              <p className="text-[#3f3f3f] leading-relaxed">
                Som utgångspunkt gäller:
              </p>
              <div className="space-y-4 mt-4">
                <div>
                  <h3 className="font-semibold text-[#3f3f3f]">
                    RUT och skatterelaterad dokumentation
                  </h3>
                  <p className="text-[#3f3f3f] leading-relaxed">
                    Uppgifter sparas under den tid som krävs enligt tillämpliga
                    skatte- och dokumentationsregler.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-[#3f3f3f]">
                    Fakturering och bokföring
                  </h3>
                  <p className="text-[#3f3f3f] leading-relaxed">
                    Uppgifter som ingår i räkenskapsinformation sparas enligt de
                    lagstadgade krav som gäller för bokföring.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-[#3f3f3f]">
                    Övriga kunduppgifter
                  </h3>
                  <p className="text-[#3f3f3f] leading-relaxed">
                    Uppgifter som inte längre behövs för ett pågående
                    kundförhållande eller något annat berättigat ändamål raderas
                    eller anonymiseras. Som utgångspunkt sparas sådana uppgifter
                    i högst 12 månader, om det inte finns ett berättigat eller
                    lagstadgat skäl att behålla dem längre.
                  </p>
                </div>
              </div>
            </section>

            <section className="mt-10">
              <h2 className="text-2xl font-bold text-[#3f3f3f] mb-4">
                7. Vem kan få tillgång till dina uppgifter?
              </h2>
              <p className="text-[#3f3f3f] leading-relaxed">
                Vi lämnar endast ut personuppgifter när det är nödvändigt för
                att kunna bedriva verksamheten, uppfylla ett avtal eller följa
                lag.
              </p>
              <p className="text-[#3f3f3f] leading-relaxed">
                Personuppgifter kan exempelvis delas med:
              </p>
              <ul className="list-disc pl-6 space-y-1 text-[#3f3f3f]">
                <li>
                  <strong>Skatteverket</strong>, när det krävs för exempelvis
                  RUT-avdrag
                </li>
                <li>
                  <strong>Bokföringsbyrå eller ekonomisk rådgivare</strong>, när
                  det behövs för bokföring och ekonomiadministration
                </li>
                <li>
                  <strong>IT- och systemleverantörer</strong>, när de
                  tillhandahåller tjänster som behövs för exempelvis bokning,
                  kommunikation eller administration
                </li>
              </ul>
              <p className="text-[#3f3f3f] leading-relaxed">
                När externa leverantörer behandlar personuppgifter för vår
                räkning säkerställer vi, när det krävs, att behandlingen
                regleras genom lämpliga avtal och säkerhetsåtgärder.
              </p>
              <p className="text-[#3f3f3f] leading-relaxed">
                Vi säljer inte dina personuppgifter och använder dem inte för
                att sälja eller marknadsföra produkter från andra företag.
              </p>
            </section>

            <section className="mt-10">
              <h2 className="text-2xl font-bold text-[#3f3f3f] mb-4">
                8. Dina rättigheter
              </h2>
              <p className="text-[#3f3f3f] leading-relaxed">
                Du har rättigheter enligt GDPR när vi behandlar dina
                personuppgifter.
              </p>
              <p className="text-[#3f3f3f] leading-relaxed">
                Du kan bland annat ha rätt att:
              </p>
              <ul className="list-disc pl-6 space-y-1 text-[#3f3f3f]">
                <li>
                  Begära information om vilka personuppgifter vi behandlar om
                  dig
                </li>
                <li>Begära rättelse av felaktiga eller ofullständiga uppgifter</li>
                <li>
                  Begära radering av dina personuppgifter när förutsättningarna
                  för detta är uppfyllda
                </li>
                <li>Begära begränsning av behandlingen</li>
                <li>Invända mot viss behandling</li>
                <li>
                  Återkalla ett samtycke när behandlingen grundar sig på
                  samtycke
                </li>
                <li>
                  I vissa fall få ut dina personuppgifter i ett strukturerat
                  och maskinläsbart format
                </li>
              </ul>
              <p className="text-[#3f3f3f] leading-relaxed">
                För att utöva dina rättigheter kan du kontakta oss på:
              </p>
              <p className="text-[#3f3f3f]">
                <a
                  href="mailto:info@swediana.se"
                  className="font-medium text-[#007a7b] hover:text-[#0c8a84] underline underline-offset-2"
                >
                  info@swediana.se
                </a>
                <br />
                <a
                  href="tel:0108085625"
                  className="font-medium text-[#007a7b] hover:text-[#0c8a84] underline underline-offset-2"
                >
                  010-808 56 25
                </a>
              </p>
              <p className="text-[#3f3f3f] leading-relaxed">
                Du har även rätt att lämna in ett klagomål till{" "}
                <a
                  href="https://www.imy.se"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#007a7b] hover:text-[#0c8a84] underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a7b] rounded"
                >
                  Integritetsskyddsmyndigheten (IMY)
                </a>{" "}
                om du anser att vår behandling av dina personuppgifter inte
                följer dataskyddsreglerna.
              </p>
            </section>

            <section className="mt-10">
              <h2 className="text-2xl font-bold text-[#3f3f3f] mb-4">
                9. Hur skyddar vi dina personuppgifter?
              </h2>
              <p className="text-[#3f3f3f] leading-relaxed">
                Vi arbetar för att skydda dina personuppgifter mot obehörig
                åtkomst, förlust, ändring och annan otillåten behandling.
              </p>
              <p className="text-[#3f3f3f] leading-relaxed">
                Våra säkerhetsåtgärder kan bland annat omfatta:
              </p>
              <ul className="list-disc pl-6 space-y-1 text-[#3f3f3f]">
                <li>Krypterade anslutningar och överföringar där det är tillämpligt</li>
                <li>Begränsad åtkomst till personuppgifter</li>
                <li>Behörighetsstyrning</li>
                <li>Säker hantering av kund- och faktureringsuppgifter</li>
                <li>Löpande granskning av system och säkerhetsrutiner</li>
              </ul>
              <p className="text-[#3f3f3f] leading-relaxed">
                Endast personer som behöver tillgång till uppgifterna för sina
                arbetsuppgifter ska ha åtkomst till dem.
              </p>
            </section>

            <section className="mt-10">
              <h2 className="text-2xl font-bold text-[#3f3f3f] mb-4">
                10. Cookies
              </h2>
              <p className="text-[#3f3f3f] leading-relaxed">
                Vår webbplats använder cookies och liknande tekniker för att
                webbplatsen ska fungera korrekt samt, där det är aktuellt, för
                statistik och analys.
              </p>
              <p className="text-[#3f3f3f] leading-relaxed">
                Cookies kan exempelvis användas för:
              </p>
              <ul className="list-disc pl-6 space-y-1 text-[#3f3f3f]">
                <li>Webbplatsens grundläggande funktioner</li>
                <li>Statistik och besöksanalys</li>
                <li>Förbättring av användarupplevelsen</li>
              </ul>
              <p className="text-[#3f3f3f] leading-relaxed">
                Du kan själv ändra inställningarna för cookies i din webbläsare.
                Observera att vissa funktioner på webbplatsen kan påverkas om du
                blockerar eller raderar cookies.
              </p>
            </section>

            <section className="mt-10">
              <h2 className="text-2xl font-bold text-[#3f3f3f] mb-4">
                11. Ändringar i denna integritetspolicy
              </h2>
              <p className="text-[#3f3f3f] leading-relaxed">
                Vi kan uppdatera denna integritetspolicy när det behövs,
                exempelvis om våra tjänster, system eller lagkrav förändras.
              </p>
              <p className="text-[#3f3f3f] leading-relaxed">
                Den senaste versionen finns alltid publicerad på vår webbplats.
                Datumet högst upp på sidan visar när policyn senast
                uppdaterades.
              </p>
            </section>

            <section className="mt-10">
              <h2 className="text-2xl font-bold text-[#3f3f3f] mb-4">
                12. Kontakta oss
              </h2>
              <p className="text-[#3f3f3f] leading-relaxed">
                Om du har frågor om hur Swediana AB behandlar personuppgifter
                eller vill använda någon av dina rättigheter är du välkommen att
                kontakta oss.
              </p>
              <p className="text-[#3f3f3f]">
                <strong>Swediana AB</strong>
                <br />
                <strong>Org.nr:</strong> 559518-0620
                <br />
                <strong>E-post:</strong>{" "}
                <a
                  href="mailto:info@swediana.se"
                  className="font-medium text-[#007a7b] hover:text-[#0c8a84] underline underline-offset-2"
                >
                  info@swediana.se
                </a>
                <br />
                <strong>Telefon:</strong>{" "}
                <a
                  href="tel:0108085625"
                  className="font-medium text-[#007a7b] hover:text-[#0c8a84] underline underline-offset-2"
                >
                  010-808 56 25
                </a>
              </p>
              <p className="text-[#3f3f3f] leading-relaxed">
                Vi hjälper dig gärna med frågor om din personliga information
                och hur vi behandlar dina personuppgifter.
              </p>
            </section>
          </div>

          <div className="mt-16 pt-8 border-t border-[#3f3f3f]/10 text-center text-sm text-[#3f3f3f]/70">
            <p className="font-semibold">Swediana AB © 2026</p>
            <p className="italic mt-1">
              Trygg service. Professionellt resultat. Med respekt för din
              integritet.
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}
