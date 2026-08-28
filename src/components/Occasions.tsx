import { useInView } from "../hooks/useInView";
import { galleryImages } from "../data/images";
import {
  IconCake,
  IconHeart,
  IconBaby,
  IconFlower,
  IconTree,
  IconBuilding,
  IconSparkle,
} from "./ui/Icons";

const occasionCards = [
  {
    Icon: IconCake,
    label: "Aniversários",
    description: "Para os dias que merecem ser celebrados com muito carinho.",
    href: "#boxes",
    image: galleryImages.boxPresenteBalao.src,
    imageAlt: galleryImages.boxPresenteBalao.alt,
  },
  {
    Icon: IconHeart,
    label: "Amor",
    description: "Pequenos gestos que dizem o que as palavras não conseguem.",
    href: "#boxes",
    image: galleryImages.boxLacoBranco.src,
    imageAlt: galleryImages.boxLacoBranco.alt,
  },
  {
    Icon: IconBaby,
    label: "Nascimento",
    description: "Celebre a chegada de uma nova vida com ternura e delicadeza.",
    href: "#boxes",
    image:
      "https://images.unsplash.com/photo-1590531189261-e023a9f89cb0?w=600&h=800&fit=crop&auto=format",
    imageAlt: "Box delicada para nascimento com flores brancas",
  },
  {
    Icon: IconFlower,
    label: "Dia da Mãe",
    description:
      "Para a pessoa mais especial. Um gesto que ela não vai esquecer.",
    href: "#boxes",
    image: galleryImages.boxCelofaneVerde.src,
    imageAlt: galleryImages.boxCelofaneVerde.alt,
  },
  {
    Icon: IconTree,
    label: "Natal",
    description: "A magia do Natal numa Box com toda a atenção ao detalhe.",
    href: "#boxes",
    image:
      "https://images.unsplash.com/photo-1610377507996-dcd4f0cfc125?w=600&h=800&fit=crop&auto=format",
    imageAlt: "Box de Natal artesanal",
  },
  {
    Icon: IconHeart,
    label: "Agradecimento",
    description:
      "Dizer obrigado de uma forma que fica na memória de quem recebe.",
    href: "#boxes",
    image:
      "https://images.unsplash.com/photo-1668127039852-0e7c8b3a1601?w=600&h=800&fit=crop&auto=format",
    imageAlt: "Box de agradecimento com laço",
  },
  {
    Icon: IconBuilding,
    label: "Empresas",
    description: "Presentes corporativos que refletem o cuidado da sua marca.",
    href: "#corporativo",
    image: galleryImages.boxEncantoMimo.src,
    imageAlt: galleryImages.boxEncantoMimo.alt,
  },
  {
    Icon: IconSparkle,
    label: "Só porque sim",
    description: "Às vezes o melhor motivo é não precisar de nenhum.",
    href: "#monte",
    image: galleryImages.boxCafeKiwi.src,
    imageAlt: galleryImages.boxCafeKiwi.alt,
  },
];

function OccasionCard({
  item,
  index,
  inView,
}: {
  item: (typeof occasionCards)[0];
  index: number;
  inView: boolean;
}) {
  return (
    <a
      href={item.href}
      className={`group block relative overflow-hidden aspect-[3/4] bg-[#E8DFD0] fade-up stagger-${Math.min((index % 4) + 1, 8)} ${inView ? "in-view" : ""}`}
      aria-label={`Ocasião: ${item.label} – ${item.description}`}
    >
      <img
        src={item.image}
        alt={item.imageAlt}
        width={600}
        height={800}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2C2218]/80 via-[#2C2218]/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <div className="mb-3 text-white/90">
          <item.Icon size={22} />
        </div>
        <h3 className="font-serif text-xl text-white mb-1">{item.label}</h3>
        <p className="text-white/70 text-sm font-light leading-snug max-w-[180px] opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          {item.description}
        </p>
      </div>
    </a>
  );
}

export default function Occasions() {
  const { ref, inView } = useInView();

  return (
    <section
      id="ocasioes"
      className="py-24 lg:py-36 bg-[#F0EBE0]"
      aria-labelledby="occasions-title"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className="text-center mb-14"
        >
          <p
            className={`text-[#6B8F71] text-xs tracking-[0.25em] uppercase font-light mb-4 fade-up ${inView ? "in-view" : ""}`}
          >
            Ocasiões
          </p>
          <h2
            id="occasions-title"
            className={`font-serif text-4xl lg:text-5xl text-[#2C2218] mb-4 fade-up stagger-1 ${inView ? "in-view" : ""}`}
          >
            Para cada momento, existe um Encanto.
          </h2>
          <p
            className={`text-[#6B5744] font-light max-w-sm mx-auto fade-up stagger-2 ${inView ? "in-view" : ""}`}
          >
            Um detalhe pode mudar o dia de alguém.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {occasionCards.map((item, i) => (
            <OccasionCard
              key={item.label}
              item={item}
              index={i}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
