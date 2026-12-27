// app/om-oss/page.tsx
import AboutGrid from "@/components/us/AboutGrid";
import Value from "@/components/us/Value";
import OmdomePage  from "@/components/us/OmdomePage";
import FindUs from "@/components/us/FindUs";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Om Swediana AB – städfirma i Uppsala & Stockholm",
  description:
    "Swediana AB är en städfirma i Uppsala och Stockholm med ISO 9001/14001, ID06, F-skatt och ansvarsförsäkring. Vi talar svenska, engelska, arabiska och turkiska.",
  alternates: { canonical: "https://www.swediana.se/omOss" },
};

export default function Page() {
  return (
    <div>
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          disablePictureInPicture
          controlsList="nodownload noremoteplayback"
          poster="/omOss/om-oss-hero.png"
          className="absolute z-0 w-auto min-w-full min-h-full max-w-none object-cover"
        >
          <source src="/omOss/clean.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <h1 className="relative z-10 text-white font-bold text-center drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)] text-3xl sm:text-5xl md:text-6xl leading-tight px-4">
          Om Swediana AB – städfirma i Uppsala, Knivsta och Stockholm
        </h1>
      </div>

      <AboutGrid />
      <Value />
      <OmdomePage />
      <FindUs />
    </div>
  );
}


