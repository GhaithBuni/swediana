import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Boka flyttstädning – begär offert",
  description:
    "Boka flyttstädning i Uppsala eller Stockholm. Fast pris efter RUT för komplett flyttstädning enligt checklista. Fönsterputs och städmaterial ingår. 14 dagars besiktningsgaranti.",
  alternates: { canonical: "https://www.swediana.se/boka-flyttstadning" },
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
