import { useState } from "react";
import { ShoppingBag, Star } from "lucide-react";
import { useInView } from "../hooks/useInView";
import {
  products,
  categories,
  type Category,
  type Product,
} from "../data/products";
import { productPriceLink } from "../lib/whatsapp";
import { IconEye } from "./ui/Icons";

function formatPrice(price: number) {
  return `€${price.toFixed(2).replace(".", ",")}`;
}

function ProductCard({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  const [added, setAdded] = useState(false);
  const { ref, inView } = useInView(0.08);
  const priceHref = productPriceLink(product.name);

  const handleAdd = () => {
    setAdded(true);
    window.setTimeout(() => {
      setAdded(false);
      document.getElementById("monte")?.scrollIntoView({ behavior: "smooth" });
    }, 900);
  };

  return (
    <article
      ref={ref as React.RefObject<HTMLElement>}
      className={`group fade-up stagger-${Math.min((index % 4) + 1, 6)} ${inView ? "in-view" : ""} flex flex-col lift-hover`}
      aria-label={product.name}
    >
      <div className="relative overflow-hidden bg-[#F0EBE0] aspect-square mb-4">
        <img
          src={product.image}
          alt={product.imageAlt}
          width={600}
          height={600}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
        />
        {product.popular && (
          <div className="absolute top-3 left-3 bg-[#6B8F71] text-white text-[10px] tracking-[0.15em] uppercase px-3 py-1 font-light flex items-center gap-1">
            <Star size={9} fill="white" aria-hidden="true" />
            Popular
          </div>
        )}
        <button
          type="button"
          onClick={handleAdd}
          aria-label={`Adicionar ${product.name} à minha Box`}
          className={`absolute bottom-0 left-0 right-0 py-3.5 text-[11px] tracking-[0.15em] uppercase font-medium transition-all duration-300 min-h-[48px] ${
            added
              ? "bg-[#2C2218] text-white translate-y-0"
              : "bg-[#FAF8F3]/95 text-[#2C2218] translate-y-full group-hover:translate-y-0 focus-visible:translate-y-0"
          }`}
        >
          {added ? "A abrir o configurador…" : "Adicionar à minha Box"}
        </button>
      </div>

      <div className="flex flex-col flex-1">
        <div className="flex flex-wrap gap-1.5 mb-2">
          {product.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="text-[10px] text-[#6B8F71] tracking-[0.12em] uppercase border border-[#E8DFD0] px-2 py-0.5"
            >
              {tag}
            </span>
          ))}
        </div>
        <h3 className="font-serif text-lg text-[#2C2218] mb-1 leading-snug">
          {product.name}
        </h3>
        <p className="text-sm text-[#6B5744] font-light leading-relaxed flex-1 mb-3">
          {product.description}
        </p>
        <div className="flex items-center justify-between gap-3 mt-auto pt-3 border-t border-[#E8DFD0]">
          <a
            href={priceHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group/price flex items-center gap-2.5 min-w-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B8F71]"
            aria-label={`Ver preço de ${product.name} no WhatsApp`}
          >
            <span
              className="font-serif text-xl text-[#2C2218] select-none blur-[5px] opacity-55 group-hover/price:blur-[3px] transition-[filter] duration-300"
              aria-hidden="true"
            >
              {formatPrice(product.price)}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.08em] uppercase text-[#6B8F71] font-medium whitespace-nowrap group-hover/price:text-[#5A7A60] transition-colors">
              <IconEye size={15} />
              Ver preço
            </span>
          </a>
          <button
            type="button"
            onClick={handleAdd}
            aria-label={`Adicionar ${product.name}`}
            className={`w-10 h-10 flex-shrink-0 flex items-center justify-center border transition-all duration-200 ${
              added
                ? "bg-[#6B8F71] border-[#6B8F71] text-white"
                : "border-[#E8DFD0] text-[#6B5744] hover:border-[#6B8F71] hover:text-[#6B8F71]"
            }`}
          >
            <ShoppingBag size={15} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Products() {
  const [activeCategory, setActiveCategory] = useState<Category | "all">(
    "all"
  );
  const { ref, inView } = useInView();

  const featured = products.filter((p) =>
    activeCategory === "all" ? true : p.category === activeCategory
  );

  return (
    <section
      id="boxes"
      className="py-24 lg:py-36 bg-[#FAF8F3]"
      aria-labelledby="products-title"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12">
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className="text-center mb-12"
        >
          <p
            className={`text-[#6B8F71] text-[11px] tracking-[0.25em] uppercase font-medium mb-4 fade-up ${inView ? "in-view" : ""}`}
          >
            Catálogo
          </p>
          <h2
            id="products-title"
            className={`font-serif text-4xl lg:text-5xl text-[#2C2218] mb-4 fade-up stagger-1 ${inView ? "in-view" : ""}`}
          >
            Cada Box, uma experiência.
          </h2>
          <p
            className={`text-[#6B5744] font-light max-w-md mx-auto fade-up stagger-2 ${inView ? "in-view" : ""}`}
          >
            Não é apenas uma caixa. É a sensação de ser lembrado.
          </p>
          <p className="text-[11px] text-[#C4A882] font-light mt-3 tracking-wide">
            Clique em &ldquo;Ver preço&rdquo; para consultar no WhatsApp
          </p>
        </div>

        <div
          className="flex flex-wrap justify-center gap-2 mb-12"
          role="tablist"
          aria-label="Categorias de produtos"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            className={`px-4 py-2.5 text-[11px] tracking-[0.15em] uppercase font-light border transition-all duration-200 min-h-[40px] ${
              activeCategory === "all"
                ? "bg-[#2C2218] text-white border-[#2C2218]"
                : "border-[#E8DFD0] text-[#6B5744] hover:border-[#6B8F71] hover:text-[#6B8F71]"
            }`}
          >
            Todos
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2.5 text-[11px] tracking-[0.15em] uppercase font-light border transition-all duration-200 min-h-[40px] ${
                activeCategory === cat.id
                  ? "bg-[#2C2218] text-white border-[#2C2218]"
                  : "border-[#E8DFD0] text-[#6B5744] hover:border-[#6B8F71] hover:text-[#6B8F71]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {featured.length === 0 ? (
          <p className="text-center text-[#6B5744] font-light py-16">
            Ainda não há produtos nesta categoria.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {featured.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}

        <div className="text-center mt-16">
          <a
            href="#monte"
            className="inline-flex items-center gap-2 text-sm text-[#6B8F71] font-light tracking-wide hover:text-[#5A7A60] transition-colors duration-200 border-b border-[#6B8F71]/30 pb-0.5 hover:border-[#5A7A60]"
          >
            Criar a minha Box personalizada →
          </a>
        </div>
      </div>
    </section>
  );
}
