import { useInView } from "../hooks/useInView";
import { BotanicalDivider, RingDecoration } from "./ui/Botanical";
import {
  IconLeaf,
  IconHeart,
  IconGift,
  IconSparkle,
} from "./ui/Icons";

const values = [
  {
    Icon: IconLeaf,
    label: "Cuidado",
    text: "Cada produto é escolhido a dedo. Nada é deixado ao acaso.",
  },
  {
    Icon: IconHeart,
    label: "Carinho",
    text: "Preparamos cada Box como se fosse para alguém que amamos.",
  },
  {
    Icon: IconGift,
    label: "Personalização",
    text: "Não há duas Boxes iguais. Cada uma conta uma história diferente.",
  },
  {
    Icon: IconSparkle,
    label: "Encanto",
    text: "O detalhe que transforma um presente comum em memória especial.",
  },
];

export default function About() {
  const { ref, inView } = useInView();

  return (
    <section
      id="conceito"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 lg:py-36 bg-[#FAF8F3] relative overflow-hidden"
      aria-labelledby="about-title"
    >
      <div
        className="absolute top-0 right-0 w-80 h-80 opacity-[0.04] pointer-events-none text-[#6B8F71]"
        aria-hidden="true"
      >
        <RingDecoration className="w-full h-full" />
      </div>

      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className={`relative scale-in ${inView ? "in-view" : ""}`}>
            <div className="aspect-[4/5] overflow-hidden bg-[#E8DFD0]">
              <img
                src="https://images.unsplash.com/photo-1707944145479-12755f0434d8?w=800&h=1000&fit=crop&auto=format"
                alt="Box Encanto Box preparada com carinho, detalhe artesanal"
                width={800}
                height={1000}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 lg:-right-8 bg-[#FAF8F3] border border-[#E8DFD0] px-5 py-4 shadow-[0_8px_30px_rgba(44,34,24,0.06)] max-w-[180px]">
              <p className="font-serif text-xl text-[#6B8F71] italic mb-1">
                à mão
              </p>
              <p className="text-xs text-[#6B5744] font-light tracking-wide leading-snug">
                Preparadas com carinho em Coimbra
              </p>
            </div>
          </div>

          <div>
            <p
              className={`text-[#6B8F71] text-xs tracking-[0.25em] uppercase font-light mb-6 fade-up ${inView ? "in-view" : ""}`}
            >
              O que é a Encanto Box
            </p>
            <h2
              id="about-title"
              className={`font-serif text-4xl lg:text-5xl text-[#2C2218] leading-[1.15] mb-6 fade-up stagger-1 ${inView ? "in-view" : ""}`}
            >
              Um presente pode ser muito mais do que um presente.
            </h2>

            <BotanicalDivider className="my-8 justify-start max-w-xs" />

            <p
              className={`text-[#6B5744] font-light leading-loose mb-8 fade-up stagger-2 ${inView ? "in-view" : ""}`}
            >
              Por trás de cada Box existe uma escolha. Uma combinação. Um
              cuidado. Um pequeno detalhe pensado para alguém especial. Cada
              produto é selecionado com intenção, cada detalhe preparado com
              presença.
            </p>
            <p
              className={`text-[#6B5744] font-light leading-loose mb-12 fade-up stagger-3 ${inView ? "in-view" : ""}`}
            >
              Não vendemos apenas caixas. Criamos momentos que merecem ser
              lembrados — e a sensação de abrir algo preparado especialmente
              para si não tem preço.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {values.map((v, i) => (
                <div
                  key={v.label}
                  className={`fade-up stagger-${i + 4} ${inView ? "in-view" : ""}`}
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="text-[#6B8F71] flex-shrink-0">
                      <v.Icon size={18} />
                    </span>
                    <span className="text-xs text-[#6B8F71] tracking-widest uppercase font-light">
                      {v.label}
                    </span>
                  </div>
                  <p className="text-sm text-[#6B5744] font-light leading-relaxed">
                    {v.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
