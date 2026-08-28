import { waLink, WA_MESSAGES } from "../lib/whatsapp";
import { LeafMark } from "./ui/Botanical";
import { IconWhatsApp } from "./ui/Icons";

const WA_ORDER = waLink(WA_MESSAGES.order);

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1625552186152-668cd2f0b707?w=1920&h=1200&fit=crop&auto=format&q=80";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100svh] flex items-end lg:items-center overflow-hidden bg-[#FAF8F3]"
      aria-label="Apresentação Encanto Box"
    >
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGE}
          alt="Box de presente artesanal Encanto Box, preparada com carinho"
          width={1920}
          height={1200}
          className="w-full h-full object-cover object-center"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F3] via-[#FAF8F3]/85 to-[#FAF8F3]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAF8F3] via-[#FAF8F3]/30 to-transparent lg:via-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-12 w-full pt-28 pb-16 lg:py-32">
        <div className="max-w-xl">
          <div className="flex items-center gap-3 mb-7 fade-up in-view">
            <LeafMark size={14} className="opacity-70" />
            <p className="text-[#6B8F71] text-[11px] tracking-[0.28em] uppercase font-medium">
              Coimbra · Cada detalhe encanta
            </p>
          </div>

          <h1 className="font-serif text-[2.75rem] sm:text-6xl lg:text-[4.5rem] text-[#2C2218] leading-[1.05] mb-6">
            <span className="block fade-up in-view stagger-1">Pequenos</span>
            <span className="block italic text-[#6B8F71] fade-up in-view stagger-2">
              detalhes.
            </span>
            <span className="block fade-up in-view stagger-3">Grandes</span>
            <span className="block fade-up in-view stagger-4">momentos.</span>
          </h1>

          <p className="text-[#6B5744] text-base sm:text-lg font-light leading-relaxed mb-10 fade-up in-view stagger-5 max-w-md">
            Boxes preparadas com carinho para transformar presentes em memórias.
            Feitas à mão, pensadas para alguém especial.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 fade-up in-view stagger-6">
            <a
              href="#monte"
              className="px-8 py-4 bg-[#6B8F71] text-white text-[11px] tracking-[0.18em] uppercase font-medium hover:bg-[#5A7A60] transition-all duration-300 text-center min-h-[48px] flex items-center justify-center"
            >
              Montar a minha Box
            </a>
            <a
              href="#boxes"
              className="px-8 py-4 border border-[#2C2218]/20 text-[#2C2218] text-[11px] tracking-[0.18em] uppercase font-medium hover:border-[#6B8F71] hover:text-[#6B8F71] transition-all duration-300 text-center min-h-[48px] flex items-center justify-center"
            >
              Conhecer as Boxes
            </a>
          </div>

          <p className="mt-12 text-[#C4A882] text-[11px] tracking-[0.2em] uppercase font-light fade-up in-view stagger-7">
            Não vendemos apenas caixas — criamos momentos.
          </p>
        </div>
      </div>

      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 z-10 pointer-events-none"
        aria-hidden="true"
      >
        <span className="text-[#C4A882] text-[10px] tracking-[0.3em] uppercase font-light">
          Descobrir
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-[#C4A882] to-transparent" />
      </div>

      <a
        href={WA_ORDER}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-40 lg:hidden w-14 h-14 bg-[#25D366] text-white flex items-center justify-center shadow-[0_8px_24px_rgba(37,211,102,0.35)] hover:scale-105 transition-transform duration-200 rounded-full"
        aria-label="Falar pelo WhatsApp"
      >
        <IconWhatsApp size={28} />
      </a>
    </section>
  );
}
