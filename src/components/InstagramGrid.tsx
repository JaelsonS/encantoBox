import { useInView } from "../hooks/useInView";
import { IconInstagram } from "./ui/Icons";
import { productImagePool } from "../data/images";

const IG_URL = "https://www.instagram.com/encanto.box.pt/";

/** Mix of real Encanto photos + complementary lifestyle shots — all unique */
const gridImages = [
  ...productImagePool,
  {
    src: "https://images.unsplash.com/photo-1630985191466-2c3ac59eaccb?w=400&h=400&fit=crop&auto=format",
    alt: "Cookies artesanais preparados com amor",
  },
  {
    src: "https://images.unsplash.com/photo-1548741487-18d363dc4469?w=400&h=400&fit=crop&auto=format",
    alt: "Seleção de doces artesanais",
  },
  {
    src: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=400&h=400&fit=crop&auto=format",
    alt: "Presente embrulhado com laço dourado",
  },
  {
    src: "https://images.unsplash.com/photo-1707944145479-12755f0434d8?w=400&h=400&fit=crop&auto=format",
    alt: "Box artesanal preparada com carinho",
  },
  {
    src: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=400&h=400&fit=crop&auto=format",
    alt: "Flores e detalhes românticos Encanto Box",
  },
];

export default function InstagramGrid() {
  const { ref, inView } = useInView();

  return (
    <section
      id="instagram"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 lg:py-36 bg-[#F0EBE0]"
      aria-labelledby="instagram-title"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-12">
          <p
            className={`text-[#6B8F71] text-xs tracking-[0.25em] uppercase font-light mb-4 fade-up ${inView ? "in-view" : ""}`}
          >
            @encanto.box.pt
          </p>
          <h2
            id="instagram-title"
            className={`font-serif text-4xl lg:text-5xl text-[#2C2218] mb-4 fade-up stagger-1 ${inView ? "in-view" : ""}`}
          >
            Um pouco do nosso Encanto.
          </h2>
          <p
            className={`text-[#6B5744] font-light fade-up stagger-2 ${inView ? "in-view" : ""}`}
          >
            Cada imagem, um momento preparado com carinho.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 mb-10">
          {gridImages.map((img, i) => (
            <a
              key={`${img.src}-${i}`}
              href={IG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative aspect-square overflow-hidden bg-[#E8DFD0] block fade-in stagger-${Math.min(i + 1, 8)} ${inView ? "in-view" : ""}`}
              aria-label={`Ver ${img.alt} no Instagram`}
            >
              <img
                src={img.src}
                alt={img.alt}
                width={400}
                height={400}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-[#2C2218]/0 group-hover:bg-[#2C2218]/30 transition-all duration-300 flex items-center justify-center">
                <IconInstagram
                  size={24}
                  className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            </a>
          ))}
        </div>

        <div className="text-center">
          <a
            href={IG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 border border-[#2C2218] text-[#2C2218] text-xs tracking-widest uppercase font-light hover:bg-[#2C2218] hover:text-white transition-all duration-300"
          >
            <IconInstagram size={16} />
            Ver mais no Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
