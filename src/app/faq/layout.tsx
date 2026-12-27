import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vanliga frågor om flyttstädning, flytthjälp och priser",
  description:
    "Svar på vanliga frågor om Swediana: priser efter RUT, 14 dagars besiktningsgaranti, vad som ingår i flyttstädning och hur bokning fungerar.",
  alternates: { canonical: "https://www.swediana.se/faq" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
