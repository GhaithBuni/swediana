import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Företagsstädning i Uppsala & Stockholm – 400 kr/timme",
  description:
    "Företagsstädning och kontorsstädning i Uppsala och Stockholm för 400 kr/timme. ISO 9001/14001, ID06 och öppet alla dagar. Ring 010-808 56 25.",
  alternates: { canonical: "https://www.swediana.se/foretagstad" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
