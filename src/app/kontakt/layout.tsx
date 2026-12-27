import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kontakta Swediana AB – öppet alla dagar",
  description:
    "Kontakta Swediana AB för flyttstädning, flytthjälp och företagsstädning i Uppsala och Stockholm. Telefon 010-808 56 25, öppet alla dagar även helger.",
  alternates: { canonical: "https://www.swediana.se/kontakt" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
