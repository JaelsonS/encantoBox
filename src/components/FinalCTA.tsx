import { useInView } from "../hooks/useInView";
import { waLink, WA_MESSAGES } from "../lib/whatsapp";
import { IconWhatsApp } from "./ui/Icons";

const WA_GENERAL = waLink(WA_MESSAGES.general);

export default function FinalCTA() {
  const { ref, inView } = useInView();

  return (
    <section
      id="contacto"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-28 lg:py-44 bg-[#FAF8F3] relative overflow-hidden"
      aria-labelledby="cta-title"
    >
      {/* Botanical decorations */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Top left ring */}
        <svg className="absolute top-0 left-0 w-72 h-72 opacity-[0.06]" viewBox="0 0 300 300">
          <circle cx="0" cy="0" r="200" stroke="#6B8F71" strokeWidth="1.5" fill="none" />
          <circle cx="0" cy="0" r="150" stroke="#6B8F71" strokeWidth="0.8" fill="none" />
          <circle cx="0" cy="0" r="100" stroke="#C4A882" strokeWidth="0.5" fill="none" />
        </svg>
        {/* Bottom right ring */}
        <svg className="absolute bottom-0 right-0 w-80 h-80 opacity-[0.06]" viewBox="0 0 320 320">
          <circle cx="320" cy="320" r="200" stroke="#6B8F71" strokeWidth="1.5" fill="none" />
          <circle cx="320" cy="320" r="150" stroke="#C4A882" strokeWidth="1" fill="none" />
          <circle cx="320" cy="320" r="100" stroke="#6B8F71" strokeWidth="0.5" fill="none" />
        </svg>
        {/* Center botanical sprigs */}
        <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] opacity-[0.03]" viewBox="0 0 600 400">
          <path d="M300 50 C300 50 420 150 420 250 C420 320 365 380 300 380 C235 380 180 320 180 250 C180 150 300 50 300 50Z" stroke="#6B8F71" strokeWidth="2" fill="none" />
          <line x1="300" y1="70" x2="300" y2="375" stroke="#6B8F71" strokeWidth="1" />
          <line x1="225" y1="200" x2="300" y2="260" stroke="#6B8F71" strokeWidth="0.8" />
          <line x1="375" y1="200" x2="300" y2="260" stroke="#6B8F71" strokeWidth="0.8" />
        </svg>
      </div>

      <div className="max-w-3xl mx-auto px-6 lg:px-12 text-center relative z-10">
        {/* Divider */}
        <div className={`flex items-center justify-center gap-4 mb-12 fade-in ${inView ? "in-view" : ""}`} aria-hidden="true">
          <div className="h-px bg-[#E8DFD0] w-16" />
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M10 1 C10 1 17 5 17 12 C17 15.9 13.9 18.5 10 18.5 C6.1 18.5 3 15.9 3 12 C3 5 10 1 10 1Z" stroke="#C4A882" strokeWidth="0.8" fill="none" />
            <line x1="10" y1="2" x2="10" y2="18" stroke="#C4A882" strokeWidth="0.6" />
          </svg>
          <div className="h-px bg-[#E8DFD0] w-16" />
        </div>

        <p className={`text-[#6B8F71] text-xs tracking-[0.25em] uppercase font-light mb-6 fade-up ${inView ? "in-view" : ""}`}>
          Começar agora
        </p>

        <h2
          id="cta-title"
          className={`font-serif text-4xl sm:text-5xl lg:text-6xl text-[#2C2218] leading-[1.1] mb-6 fade-up stagger-1 ${inView ? "in-view" : ""}`}
        >
          Quem você gostaria de encantar hoje?
        </h2>

        <p className={`text-[#6B5744] font-light text-lg leading-relaxed mb-12 fade-up stagger-2 ${inView ? "in-view" : ""}`}>
          Escolha os detalhes, nós cuidamos do resto.
        </p>

        <div className={`flex flex-col sm:flex-row gap-4 justify-center fade-up stagger-3 ${inView ? "in-view" : ""}`}>
          <a
            href="#monte"
            className="px-10 py-4 bg-[#6B8F71] text-white text-xs tracking-widest uppercase font-light hover:bg-[#5A7A60] transition-all duration-300 hover:shadow-lg hover:shadow-[#6B8F71]/20"
          >
            Montar a minha Box
          </a>
          <a
            href={WA_GENERAL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 border border-[#2C2218]/25 text-[#2C2218] text-xs tracking-widest uppercase font-light hover:border-[#6B8F71] hover:text-[#6B8F71] transition-all duration-300 flex items-center justify-center gap-2"
          >
            <IconWhatsApp size={16} />
            Falar pelo WhatsApp
          </a>
        </div>

        {/* Tagline */}
        <p className={`text-[#C4A882] text-xs tracking-[0.2em] uppercase font-light mt-16 fade-in stagger-4 ${inView ? "in-view" : ""}`}>
          Cada detalhe encanta.
        </p>
      </div>
    </section>
  );
}
