import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Boka flytthjälp – begär offert",
  description:
    "Boka flytthjälp med bärhjälp och transport i Uppsala eller Stockholm. Begär fast pris hos Swediana AB.",
  alternates: { canonical: "https://www.swediana.se/boka-flytthjalp" },
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
