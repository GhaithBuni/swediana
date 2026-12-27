/**
 * JSON-LD helpers (server-rendered, no client JS).
 * No aggregateRating/review markup: ratings shown on the site come from
 * Reco/Google and must not be marked up as first-party reviews.
 */
const BASE = "https://www.swediana.se";

export type Faq = { q: string; a: string };

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function ServiceSchema({
  name,
  description,
  path,
  areaServed,
  priceFromSek,
  priceNote,
}: {
  name: string;
  description: string;
  path: string;
  areaServed: string[];
  /** Lowest published price in SEK, only when the page states it. */
  priceFromSek?: number;
  priceNote?: string;
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name,
        description,
        url: `${BASE}${path}`,
        serviceType: name,
        provider: {
          "@type": "CleaningService",
          "@id": `${BASE}/#business`,
          name: "Swediana AB",
          url: BASE,
          telephone: "+46108085625",
          email: "info@swediana.se",
        },
        areaServed: areaServed.map((city) => ({ "@type": "City", name: city })),
        ...(priceFromSek
          ? {
              offers: {
                "@type": "Offer",
                priceCurrency: "SEK",
                price: priceFromSek,
                description: priceNote,
                url: `${BASE}${path}`,
                availability: "https://schema.org/InStock",
              },
            }
          : {}),
      }}
    />
  );
}

export function FaqSchema({ faqs }: { faqs: Faq[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      }}
    />
  );
}

export function BreadcrumbSchema({
  items,
}: {
  items: { name: string; path: string }[];
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { name: "Startsida", path: "/" },
          ...items,
        ].map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: `${BASE}${item.path === "/" ? "" : item.path}`,
        })),
      }}
    />
  );
}
