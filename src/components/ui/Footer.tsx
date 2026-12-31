import Link from "next/link";
import Image from "next/image";
import { Pacifico } from "next/font/google";
import { Instagram, Facebook } from "lucide-react";
import { openCookieConsent } from "@/components/CookieConsent";

// Font import
const pacifico = Pacifico({ subsets: ["latin"], weight: "400", display: "swap" });

const Footer = () => (
  <footer className="relative bg-[#e6f7f5] text-[#3f3f3f] overflow-hidden">
    {/* SVG Illustration */}
    <div
      className="absolute md:top-[-20vh] md:left-[-8vw] md:w-[30vw] md:h-[30vw] sm:w-[40vw] h-[40vw] top-[-6vh] left-[-25vw]"
      style={{ zIndex: 1 }}
      aria-hidden="true"
    >
      <img
        loading="lazy"
        src="/footer_iluation.svg"
        alt=""
        className="w-full h-full object-cover"
      />
    </div>

    {/* Footer content */}
    <div className="relative z-10 w-full max-w-6xl mx-auto px-6 py-12 flex flex-col items-center">
      {/* Brand + tagline */}
      <div className="space-y-4 text-center mb-10">
        <h3 className={`text-5xl ${pacifico.className}`}>Swediana AB</h3>
        <p className="max-w-2xl mx-auto text-lg md:text-xl">
          Vi erbjuder högkvalitativa och miljövänliga städtjänster för både hem
          och företag, så att du kan njuta av en ren och fräsch miljö.
        </p>
      </div>

      {/* Footer columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-20 justify-items-center text-center mb-10">
        {/* Om oss */}
        <div>
          <h4 className="text-2xl font-semibold mb-2">Om oss</h4>
          <ul className="space-y-2">
          
            <li>
              <Link href="/faq" className="hover:text-[#00ada1]">
                FAQ
              </Link>
            </li>
            <li>
              <Link href="/kontakt" className="hover:text-[#00ada1]">
                Kontakta oss
              </Link>
            </li>
          </ul>
        </div>

        {/* Våra tjänster */}
        <div>
          <h4 className="text-2xl font-semibold mb-2">Våra tjänster</h4>
          <ul className="space-y-2">
            <li>
              <Link href="/flyttstadning-uppsala" className="hover:text-[#00ada1]">
                Flyttstädning Uppsala
              </Link>
            </li>
            <li>
              <Link href="/flyttstadning-stockholm" className="hover:text-[#00ada1]">
                Flyttstädning Stockholm
              </Link>
            </li>
            <li>
              <Link href="/flyttstadning-knivsta" className="hover:text-[#00ada1]">
                Flyttstädning Knivsta
              </Link>
            </li>
            <li>
              <Link href="/flytthjalpinfo" className="hover:text-[#00ada1]">
                Flytthjälp
              </Link>
            </li>
            <li>
              <Link href="/byggstadinfo" className="hover:text-[#00ada1]">
                Byggstädning
              </Link>
            </li>
            <li>
              <Link href="/foretagstad" className="hover:text-[#00ada1]">
                Företagsstädning
              </Link>
            </li>
            <li>
              <Link href="/fonsterputs" className="hover:text-[#00ada1]">
                Fönsterputs
              </Link>
            </li>
          </ul>
        </div>

        {/* Sociala medier */}
        <div>
          <h4 className="text-2xl font-semibold mb-2">Sociala medier</h4>
          <div className="flex flex-col items-center gap-3 mt-3">
            <Link
              href="https://www.instagram.com/swedianaab/"
              className="flex items-center gap-2 p-2 hover:text-[#00ada1] transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram size={24} color="#3f3f3f" />
              <span>Instagram</span>
            </Link>
            <Link
              href="https://www.facebook.com/share/1DB4nrMdgr/"
              className="flex items-center gap-2 p-2 hover:text-[#00ada1] transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Facebook size={24} color="#3f3f3f" />
              <span>Facebook</span>
            </Link>
            <Link
              href="https://www.tiktok.com/@swedianaab"
              className="flex items-center gap-2 p-2 hover:text-[#00ada1] transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#3f3f3f" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
              <span>TikTok</span>
            </Link>
          </div>
        </div>
      </div>
      <p className="mb-4 text-center text-sm text-gray-600">ISO 9001 (kvalitet) · ISO 14001 (miljö) · ID06 på all personal · F-skatt · Ansvarsförsäkring</p>
      {/* Stämpel-sektion */}
      <div className="mb-12 w-full">
        <div
          className="
      flex
      flex-wrap
      justify-center
      md:justify-between
      items-center
      gap-4
      sm:gap-6
      max-w-4xl
      mx-auto
      px-2
    "
        >
          <Image
            src="/stampel/1.png"
            alt="Swediana AB – certifiering och kvalitetsstämpel 1"
            width={160}
            height={64}
            loading="lazy"
            sizes="160px"
            className="h-10 sm:h-12 md:h-16 w-auto object-contain grayscale hover:grayscale-0 transition"
          />
          <Image
            src="/stampel/2.png"
            alt="Swediana AB – certifiering och kvalitetsstämpel 2"
            width={160}
            height={64}
            loading="lazy"
            sizes="160px"
            className="h-10 sm:h-12 md:h-16 w-auto object-contain grayscale hover:grayscale-0 transition"
          />
          <Image
            src="/stampel/3.png"
            alt="Swediana AB – certifiering och kvalitetsstämpel 3"
            width={160}
            height={64}
            loading="lazy"
            sizes="160px"
            className="h-10 sm:h-12 md:h-16 w-auto object-contain grayscale hover:grayscale-0 transition"
          />
          <Image
            src="/stampel/4.png"
            alt="Swediana AB – certifiering och kvalitetsstämpel 4"
            width={160}
            height={64}
            loading="lazy"
            sizes="160px"
            className="h-10 sm:h-12 md:h-16 w-auto object-contain grayscale hover:grayscale-0 transition"
          />
          <Image
            src="/stampel/5.png"
            alt="Swediana AB – certifiering och kvalitetsstämpel 5"
            width={160}
            height={64}
            loading="lazy"
            sizes="160px"
            className="h-10 sm:h-12 md:h-16 w-auto object-contain grayscale hover:grayscale-0 transition"
          />
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-black/10 pt-6 mb-2 w-full"></div>

      {/* Bottom row */}
      <div className="w-full flex flex-col md:flex-row items-center justify-between text-xs px-2 gap-2">
        <span className="text-center md:text-left">
          Swediana AB © 2026. Alla rättigheter förbehållna
        </span>
        <span className="flex items-center gap-4">
          <Link
            href="/integritetspolicy"
            className="hover:text-[#00ada1] transition-colors"
          >
            Integritetspolicy
          </Link>
          <button
            type="button"
            onClick={openCookieConsent}
            className="hover:text-[#00ada1] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a7b] rounded"
          >
            Cookie-inställningar
          </button>
        </span>
      </div>
    </div>
  </footer>
);

export default Footer;
