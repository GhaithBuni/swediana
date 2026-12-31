"use client";

import Image from "next/image";
import Nav from "../components/Nav";
import { useEffect } from "react";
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
      {/* Hero Section – image only; hero text/buttons moved into Flyttstädning card */}
      <div className="relative flex flex-col justify-center items-center min-h-screen px-4 py-24">
        <Image
          src="/land-page.jpg"
          alt="Swediana AB – flyttstädning, flytthjälp och städning i Uppsala och Knivsta"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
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