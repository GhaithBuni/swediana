import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Boka byggstädning – begär offert",
  description:
    "Begär offert på byggstädning i Uppsala eller Stockholm. ID06, ISO 9001/14001 och ansvarsförsäkring.",
  alternates: { canonical: "https://www.swediana.se/boka-byggstad" },
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
