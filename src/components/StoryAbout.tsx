import { useInView } from "../hooks/useInView";
import { IconRecycle, IconHeart, IconMapPin } from "./ui/Icons";

export default function StoryAbout() {
  const { ref, inView } = useInView();

  return (
    <section
      id="sobre"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 lg:py-36 bg-[#F0EBE0] relative overflow-hidden"
      aria-labelledby="story-title"
    >
      {/* Botanical decoration */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 opacity-[0.06] pointer-events-none" aria-hidden="true">
        <svg width="300" height="400" viewBox="0 0 300 400" fill="none">
          <path d="M150 20 C150 20 250 80 250 200 C250 280 200 360 150 380 C100 360 50 280 50 200 C50 80 150 20 150 20Z" stroke="#6B8F71" strokeWidth="1.5" />
          <path d="M150 60 C150 60 220 110 220 200 C220 265 185 330 150 345 C115 330 80 265 80 200 C80 110 150 60 150 60Z" stroke="#6B8F71" strokeWidth="1" />
          <line x1="150" y1="30" x2="150" y2="375" stroke="#6B8F71" strokeWidth="0.8" />
          <line x1="90" y1="150" x2="150" y2="200" stroke="#6B8F71" strokeWidth="0.5" />
          <line x1="210" y1="150" x2="150" y2="200" stroke="#6B8F71" strokeWidth="0.5" />
          <line x1="80" y1="240" x2="150" y2="270" stroke="#6B8F71" strokeWidth="0.5" />
          <line x1="220" y1="240" x2="150" y2="270" stroke="#6B8F71" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <p className={`text-[#6B8F71] text-xs tracking-[0.25em] uppercase font-light mb-6 fade-up ${inView ? "in-view" : ""}`}>
              Sobre nós
            </p>
            <h2
              id="story-title"
              className={`font-serif text-4xl lg:text-5xl text-[#2C2218] leading-[1.15] mb-8 fade-up stagger-1 ${inView ? "in-view" : ""}`}
            >
              Por trás de cada Box existe uma escolha.
            </h2>

            <div className={`space-y-5 text-[#6B5744] font-light leading-loose fade-up stagger-2 ${inView ? "in-view" : ""}`}>
              <p>
                Uma combinação. Um cuidado. Um pequeno detalhe pensado para
                alguém especial.
              </p>
              <p>
                Na Encanto Box, acreditamos que um presente é muito mais do que
                aquilo que está dentro da caixa. É o gesto de parar, pensar, e
                escolher algo que represente genuinamente o que sentimos por
                quem queremos.
              </p>
              <p>
                Cada produto é selecionado com intenção. Cada embalagem é
                preparada com presença. Cada cartão é escrito com atenção. É
                assim que transformamos momentos comuns em experiências que ficam
                na memória.
              </p>
            </div>

            {/* Values */}
            <div className={`mt-10 grid grid-cols-3 gap-6 pt-8 border-t border-[#E8DFD0] fade-up stagger-3 ${inView ? "in-view" : ""}`}>
              {[
                { Icon: IconRecycle, label: "Materiais naturais e sustentáveis" },
                { Icon: IconHeart, label: "Preparadas à mão com cuidado" },
                { Icon: IconMapPin, label: "Feito em Coimbra, Portugal" },
              ].map((v) => (
                <div key={v.label} className="text-center">
                  <div className="flex justify-center text-[#6B8F71] mb-3">
                    <v.Icon size={22} />
                  </div>
                  <p className="text-xs text-[#6B5744] font-light leading-snug">{v.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Image collage */}
          <div className={`grid grid-cols-2 gap-4 scale-in ${inView ? "in-view" : ""}`}>
            <div className="aspect-[3/4] overflow-hidden bg-[#E8DFD0] col-span-1">
              <img
                src="/images/products/box-cafe-croissant.jpg"
                alt="Box Encanto Box com croissant, uvas e elementos naturais"
                width={400}
                height={530}
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-600"
              />
            </div>
            <div className="flex flex-col gap-4">
              <div className="aspect-square overflow-hidden bg-[#E8DFD0]">
                <img
                  src="/images/products/cookies-artesanais.jpg"
                  alt="Cookies artesanais Encanto Box"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-600"
                />
              </div>
              <div className="aspect-square overflow-hidden bg-[#E8DFD0]">
                <img
                  src="/images/products/box-celofane-verde.jpg"
                  alt="Box Encanto Box com laço verde e apresentação especial"
                  width={400}
                  height={400}
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-600"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
