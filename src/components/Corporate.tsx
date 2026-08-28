import { useInView } from "../hooks/useInView";
import { waLink, WA_MESSAGES } from "../lib/whatsapp";
import {
  IconGift,
  IconBuilding,
  IconHandshake,
  IconUsers,
  IconCalendar,
  IconPen,
  IconWhatsApp,
} from "./ui/Icons";

const WA_CORPORATE = waLink(WA_MESSAGES.corporate);

const features = [
  { Icon: IconGift, label: "Presentes Corporativos" },
  { Icon: IconBuilding, label: "Eventos de Empresa" },
  { Icon: IconHandshake, label: "Clientes e Parceiros" },
  { Icon: IconUsers, label: "Equipas e Colaboradores" },
  { Icon: IconCalendar, label: "Datas Comemorativas" },
  { Icon: IconPen, label: "Kits Personalizados" },
];

export default function Corporate() {
  const { ref, inView } = useInView();

  return (
    <section
      id="corporativo"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 lg:py-36 bg-[#2C2218] relative overflow-hidden"
      aria-labelledby="corporate-title"
    >
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 800 600"
          className="w-full h-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle
            cx="700"
            cy="100"
            r="250"
            stroke="#C4A882"
            strokeWidth="1"
            fill="none"
          />
          <circle
            cx="700"
            cy="100"
            r="180"
            stroke="#C4A882"
            strokeWidth="0.5"
            fill="none"
          />
          <circle
            cx="100"
            cy="500"
            r="200"
            stroke="#C4A882"
            strokeWidth="0.8"
            fill="none"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className={`scale-in ${inView ? "in-view" : ""}`}>
            <div className="relative">
              <div className="aspect-[4/3] overflow-hidden bg-[#3A2D20]">
                <img
                  src="/images/products/box-encanto-mimo.jpg"
                  alt="Box corporativa Encanto Box elegantly prepared"
                  width={800}
                  height={600}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-80 hover:opacity-90 transition-opacity duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#2C2218]/60" />
              </div>
              <div className="absolute -bottom-5 -right-4 bg-[#6B8F71] text-white px-5 py-4 max-w-[160px]">
                <p className="font-serif text-lg italic leading-snug">
                  Feito à sua medida
                </p>
                <p className="text-[11px] font-light tracking-wide opacity-80 mt-1">
                  Clientes · Equipas · Eventos
                </p>
              </div>
            </div>
          </div>

          <div>
            <p
              className={`text-[#C4A882] text-xs tracking-[0.25em] uppercase font-light mb-6 fade-up ${inView ? "in-view" : ""}`}
            >
              Soluções Empresariais
            </p>
            <h2
              id="corporate-title"
              className={`font-serif text-4xl lg:text-5xl text-white leading-[1.1] mb-6 fade-up stagger-1 ${inView ? "in-view" : ""}`}
            >
              Um detalhe que a sua empresa não será esquecida.
            </h2>
            <p
              className={`text-white/60 font-light leading-loose mb-10 fade-up stagger-2 ${inView ? "in-view" : ""}`}
            >
              Transformamos o seu gesto corporativo numa experiência de marca.
              Cada Box personalizada com a identidade da sua empresa — para
              clientes, colaboradores e eventos que deixam memória.
            </p>

            <div
              className={`grid grid-cols-2 sm:grid-cols-3 gap-5 mb-10 fade-up stagger-3 ${inView ? "in-view" : ""}`}
            >
              {features.map((f) => (
                <div
                  key={f.label}
                  className="flex items-start gap-3 text-white/70 font-light text-sm"
                >
                  <span className="text-[#C4A882] mt-0.5 flex-shrink-0">
                    <f.Icon size={18} />
                  </span>
                  <span>{f.label}</span>
                </div>
              ))}
            </div>

            <a
              href={WA_CORPORATE}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-3 px-8 py-4 bg-[#C4A882] text-[#2C2218] text-xs tracking-widest uppercase font-light hover:bg-[#DDD0BB] transition-colors duration-300 fade-up stagger-4 ${inView ? "in-view" : ""}`}
            >
              <IconWhatsApp size={16} />
              Quero uma proposta corporativa
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
