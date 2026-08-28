import { useInView } from "../hooks/useInView";

const testimonials = [
  {
    quote:
      "Cada detalhe estava perfeito. Foi impossível não sorrir ao abrir a Box.",
    attribution: "Cliente Encanto Box",
    context: "Coimbra",
    stars: 5,
  },
  {
    quote:
      "Uma experiência linda do início ao fim. Tudo pensado com tanto carinho.",
    attribution: "Cliente Encanto Box",
    context: "Encomenda personalizada",
    stars: 5,
  },
  {
    quote:
      "Não é apenas uma Box — é a sensação de ser lembrado. Uma memória que fica.",
    attribution: "Cliente Encanto Box",
    context: "Presente especial",
    stars: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1 mb-4" aria-label={`${count} estrelas de 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 12 12"
          fill={i < count ? "#C4A882" : "#E8DFD0"}
          className="w-3 h-3"
          aria-hidden="true"
        >
          <path d="M6 0l1.545 3.09L11 3.635l-2.5 2.43.59 3.435L6 7.77l-3.09 1.73.59-3.435L1 3.635l3.455-.545z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const { ref, inView } = useInView();

  return (
    <section
      id="testemunhos"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 lg:py-36 bg-[#FAF8F3]"
      aria-labelledby="testimonials-title"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12">
        <div className="text-center mb-14">
          <p
            className={`text-[#6B8F71] text-[11px] tracking-[0.25em] uppercase font-medium mb-4 fade-up ${inView ? "in-view" : ""}`}
          >
            O que dizem de nós
          </p>
          <h2
            id="testimonials-title"
            className={`font-serif text-4xl lg:text-5xl text-[#2C2218] fade-up stagger-1 ${inView ? "in-view" : ""}`}
          >
            Histórias de Encanto.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t, i) => (
            <figure
              key={t.quote}
              className={`bg-[#F0EBE0]/80 p-8 border border-[#E8DFD0]/60 fade-up stagger-${i + 2} ${inView ? "in-view" : ""}`}
            >
              <Stars count={t.stars} />
              <blockquote>
                <p className="font-serif text-lg text-[#2C2218] leading-relaxed italic mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </blockquote>
              <figcaption>
                <p className="text-sm text-[#2C2218] font-light">
                  {t.attribution}
                </p>
                <p className="text-xs text-[#6B5744] font-light mt-0.5 tracking-wide">
                  {t.context}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
