import { useInView } from "../hooks/useInView";

export default function Coimbra() {
  const { ref, inView } = useInView();

  return (
    <section
      id="coimbra"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative h-[420px] lg:h-[520px] overflow-hidden"
      aria-labelledby="coimbra-title"
    >
      <img
        src="/images/products/box-cafe-cerejas.jpg"
        alt="Box Encanto Box preparada em Coimbra com produtos locais"
        width={1600}
        height={800}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-[#2C2218]/60" />
      <div className="absolute inset-0 flex items-center justify-center text-center px-6">
        <div>
          <p className={`text-[#C4A882] text-xs tracking-[0.3em] uppercase font-light mb-6 fade-up ${inView ? "in-view" : ""}`}>
            Coimbra · Portugal
          </p>
          <h2
            id="coimbra-title"
            className={`font-serif text-4xl lg:text-6xl text-white mb-6 leading-[1.1] fade-up stagger-1 ${inView ? "in-view" : ""}`}
          >
            Feito em Coimbra,
            <br />
            <span className="italic text-[#DDD0BB]">preparado para encantar.</span>
          </h2>
          <p className={`text-white/70 font-light max-w-md mx-auto leading-relaxed fade-up stagger-2 ${inView ? "in-view" : ""}`}>
            Da cidade do saber e da tradição, levamos um pedaço de autenticidade
            portuguesa em cada Box que preparamos.
          </p>
        </div>
      </div>
    </section>
  );
}
