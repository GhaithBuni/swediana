import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Flyttfirma i Uppsala – flytthjälp och flyttstädning",
  description:
    "Flyttfirma i Uppsala: bärhjälp, transport och flyttstädning med allt ingår och 14 dagars besiktningsgaranti. Ring 010-808 56 25 för fast pris.",
  alternates: { canonical: "https://www.swediana.se/uppsalaflytt" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
