import type { Metadata } from "next";
import { alata, manrope } from "./fonts";
import "./globals.css";
import Nav from "../components/Nav";
import Footer from "@/components/ui/Footer";
import { Toaster } from "sonner";
import Script from "next/script";
import CookieConsent from "@/components/CookieConsent";
import AnalyticsEvents from "@/components/AnalyticsEvents";
import MobileStickyBar from "@/components/MobileStickyBar";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.swediana.se"),
  title: {
    default: "Flyttstädning, flytthjälp & städning i Uppsala och Knivsta | Swediana",
    template: "%s | Swediana",
  },
  description:
    "Swediana AB: flyttstädning från 1 750 kr efter RUT med 14 dagars besiktningsgaranti, flytthjälp, byggstäd och företagsstädning i Uppsala, Knivsta och Stockholm.",
  alternates: { canonical: "https://www.swediana.se" },
  keywords: [
    "Swediana",
    "flytthjälp Uppsala",
    "flyttstädning Uppsala",
    "flyttstäd Uppsala",
    "flyttstädning pris",
    "billig flyttstädning Uppsala",
    "flyttstädning garanti",
    "flyttstädning checklista",
    "vad ingår i flyttstädning",
    "byggstäd Uppsala",
    "företagsstädning Uppsala",
    "flyttfirma Uppsala",
    "städfirma Uppsala",
    "professionell städning",
    "flyttjänster",
    "RUT-avdrag",
  ],
  authors: [{ name: "Swediana" }],
  creator: "Swediana",
  publisher: "Swediana",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "sv_SE",
    url: "https://www.swediana.se",
    siteName: "Swediana",
    title: "Flyttstädning, flytthjälp & städning i Uppsala och Knivsta | Swediana",
    description:
      "Flyttstädning från 1 750 kr efter RUT. Fast pris för komplett flyttstädning enligt checklista. Fönsterputs och städmaterial ingår. 14 dagars besiktningsgaranti. Uppsala, Knivsta och Stockholm.",
    images: [
      {
        url: "/og_image.png",
        width: 1200,
        height: 630,
        alt: "Swediana - Flytthjälp och Städning i Uppsala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Flyttstädning, flytthjälp & städning i Uppsala och Knivsta | Swediana",
    description:
      "Professionell flytthjälp, flyttstäd, byggstäd och företagsstädning i Uppsala.",
    images: ["/og_image.png"],
  },
  category: "services",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="sv" className="h-full">
      <head>
        <meta name="apple-mobile-web-app-title" content="Swediana" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "CleaningService",
              "@id": "https://www.swediana.se/#business",
              name: "Swediana AB",
              logo: "https://www.swediana.se/logo.svg",
              image: "https://www.swediana.se/og_image.png",
              url: "https://www.swediana.se",
              telephone: "+46108085625",
              email: "info@swediana.se",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Emil Sjögrens väg 16A",
                postalCode: "741 43",
                addressLocality: "Knivsta",
                addressCountry: "SE",
              },
              areaServed: [
                { "@type": "City", name: "Uppsala" },
                { "@type": "City", name: "Knivsta" },
                { "@type": "City", name: "Stockholm" },
              ],
              sameAs: [
                "https://www.facebook.com/share/1DB4nrMdgr/",
                "https://www.instagram.com/swedianaab",
                "https://www.tiktok.com/@swedianaab",
              ],
            }),
          }}
        />


        {/* Google Consent Mode defaults — beforeInteractive so the
            defaults are set before GTM/gtag.js can fire any tag.
            All four keys default to denied unless a stored choice
            grants them (CookieConsent updates on choice). */}
        <Script id="consent-default" strategy="beforeInteractive">
          {`
            (function() {
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              var consent = {};
              try {
                var raw = window.localStorage.getItem('swediana-consent');
                if (raw) consent = JSON.parse(raw);
              } catch (e) {
                consent = {};
              }
              var adGranted = consent.advertising === true ? 'granted' : 'denied';
              var analyticsGranted = consent.analytics === true ? 'granted' : 'denied';
              gtag('consent', 'default', {
                ad_storage: adGranted,
                ad_user_data: adGranted,
                ad_personalization: adGranted,
                analytics_storage: analyticsGranted,
                wait_for_update: 500
              });
            })();
          `}
        </Script>

        {/* Google Tag Manager script */}
        <Script id="gtm-script" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-P4B23ZJP');
          `}
        </Script>

        {/* Google Tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-BVQYHZRKRE"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-BVQYHZRKRE');
          `}
        </Script>
      </head>

      <body
        className={`${alata.variable} ${manrope.variable} antialiased min-h-dvh flex flex-col`}
      >
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-P4B23ZJP"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End GTM noscript */}

        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileStickyBar />
        <Toaster position="top-right" />
        <CookieConsent />
        {/* Global tel:/mailto: click tracking -> GA4 phone_click/email_click */}
        <AnalyticsEvents />
      </body>
    </html>
  );
}
