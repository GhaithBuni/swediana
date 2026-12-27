"use client";

import Image from "next/image";
import Nav from "../components/Nav";
import { useEffect } from "react";
import Link from "next/link";
import Tjanster from "../components/tjanster";
import Swediana from "../components/swediana";
import BookingFlowPage from "../components/BookingFlowPage";
import OmdomePage from "../components/OmdomePage";
import VarforPage from "../components/VarforPage";
import SlappnaAvPage from "../components/SlappnaAvPage";
import Certifications from "../components/us/Certifications";



export default function Home() {
  // Hantera smooth scroll när sidan laddas med hash
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  }, []);

  return (
    <div>
      {/* Hero Section – static text, readable without JavaScript */}
      <div className="relative flex flex-col justify-center items-center min-h-screen px-4 py-24">
        <Image
          src="/land-page.jpg"
          alt="Swediana AB – flyttstädning, flytthjälp och städning i Uppsala och Knivsta"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <h1 className="relative z-10 text-white font-bold leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-center max-w-4xl">
          Flyttstädning och städning i Uppsala, Stockholm och Knivsta – din pålitliga städ- och flyttfirma
        </h1>
        <p className="relative z-10 mt-6 text-white text-base sm:text-lg md:text-xl text-center max-w-3xl leading-relaxed">
          Flyttstädning från 1 750 kr efter RUT, flytthjälp, företagsstädning,
          byggstädning och fönsterputs. Fönsterputs ingår i flyttstädningen,
          med 14 dagars besiktningsgaranti – och du betalar efter utfört arbete.
        </p>
        <div className="relative z-10 mt-8 flex flex-col sm:flex-row gap-4">
          <Link
            href="/flyttstadning-uppsala#pris"
            className="inline-flex items-center justify-center rounded-full bg-[#28ebde] text-gray-900 px-8 py-4 font-bold shadow-lg hover:scale-105 transition"
          >
            Räkna ut ditt pris
          </Link>
          <a
            href="tel:+46108085625"
            className="inline-flex items-center justify-center rounded-full bg-white text-teal-700 px-8 py-4 font-bold shadow-lg hover:scale-105 transition"
          >
            Ring 010-808 56 25
          </a>
        </div>
      </div>

      {/* Trust block */}
      <section className="bg-[#007a7b] text-white py-4 px-4">
        <p className="max-w-5xl mx-auto text-center text-sm sm:text-base md:text-lg font-semibold leading-relaxed">
          ISO 9001 &amp; ISO 14001 · ID06 · F-skatt · Ansvarsförsäkring ·{" "}
          <a
            href="https://www.reco.se/swediana-ab"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-[#28ebde]"
          >
            4,3/5 på Reco (38 omdömen)
          </a>
        </p>
      </section>

      {/* Tjänster Section - med ID för scroll */}
      <section id="tjanster" className="scroll-mt-20">
        <Tjanster />
      </section>

      {/* Övriga sektioner - lägg till ID:n om du vill länka till dem också */}
      <section id="swediana" className="scroll-mt-20">
        <Swediana />
      </section>

      <section id="booking" className="scroll-mt-20">
        <BookingFlowPage />
      </section>

      <section id="slappna-av" className="scroll-mt-20">
        <SlappnaAvPage />
      </section>
      <Certifications />

      <section id="varfor" className="scroll-mt-20">
        <VarforPage />
      </section>
    </div>
  );
}