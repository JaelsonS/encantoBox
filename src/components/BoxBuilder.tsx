import { useState } from "react";
import { ChevronRight, ChevronLeft, Plus, Minus, Check, X } from "lucide-react";
import {
  occasions,
  boxSizes,
  builderProducts,
  packagingColors,
  type Product,
} from "../data/products";
import { useInView } from "../hooks/useInView";
import { WA_NUMBER } from "../lib/whatsapp";
import {
  OCCASION_ICONS,
  BOX_SIZE_ICONS,
  IconWhatsApp,
  type OccasionIconId,
  type BoxSizeIconId,
} from "./ui/Icons";

interface Selected {
  product: Product;
  qty: number;
}

interface Personalization {
  message: string;
  recipientName: string;
  senderName: string;
  packagingColor: string;
  notes: string;
}

interface BoxState {
  occasion: string;
  boxSize: string;
  selectedProducts: Selected[];
  personalization: Personalization;
}

function buildMessage(state: BoxState) {
  const size = boxSizes.find((b) => b.id === state.boxSize);
  const occ = occasions.find((o) => o.id === state.occasion);
  const items = state.selectedProducts
    .map((s) => `- ${s.product.name}${s.qty > 1 ? ` (x${s.qty})` : ""}`)
    .join("\n");
  const p = state.personalization;

  return `Olá Encanto Box! 🤍

Gostaria de montar uma Box personalizada.

Ocasião: ${occ?.label ?? state.occasion}
Tamanho: ${size?.label ?? state.boxSize}
Embalagem: ${packagingColors.find((c) => c.id === p.packagingColor)?.label ?? p.packagingColor}

Produtos:
${items || "(nenhum produto selecionado)"}

Mensagem no cartão:
${p.message || "(sem mensagem)"}

Nome de quem recebe:
${p.recipientName || "(não indicado)"}

Nome de quem envia:
${p.senderName || "(não indicado)"}
${p.notes ? `\nObservações:\n${p.notes}` : ""}

Gostaria de receber ajuda para finalizar a minha encomenda. 🌿`;
}

const STEPS = ["Ocasião", "Tamanho", "Produtos", "Personalização", "Resumo"];

/** Positions for items inside the visual box composition */
const SLOT_POSITIONS = [
  { top: "18%", left: "22%", rotate: "-6deg", z: 2 },
  { top: "20%", left: "52%", rotate: "4deg", z: 3 },
  { top: "42%", left: "14%", rotate: "3deg", z: 2 },
  { top: "44%", left: "42%", rotate: "-3deg", z: 4 },
  { top: "46%", left: "68%", rotate: "7deg", z: 3 },
  { top: "64%", left: "28%", rotate: "-5deg", z: 2 },
  { top: "66%", left: "55%", rotate: "2deg", z: 3 },
  { top: "32%", left: "70%", rotate: "-8deg", z: 1 },
];

function VisualBox({
  selected,
  packagingColor,
}: {
  selected: Selected[];
  packagingColor: string;
}) {
  const bg =
    packagingColors.find((c) => c.id === packagingColor)?.color ?? "#F0EBE0";

  const tiles: { product: Product; key: string }[] = [];
  selected.forEach((s) => {
    for (let i = 0; i < s.qty; i++) {
      tiles.push({ product: s.product, key: `${s.product.id}-${i}` });
    }
  });
  const visible = tiles.slice(0, 8);

  return (
    <div
      className="relative aspect-[5/4] w-full overflow-hidden border border-[#E8DFD0]"
      style={{ backgroundColor: bg }}
      aria-label={
        selected.length === 0
          ? "Box vazia — adicione produtos"
          : `Box com ${tiles.length} produto${tiles.length !== 1 ? "s" : ""}`
      }
    >
      {/* Tissue / liner */}
      <div
        className="absolute inset-3 border border-dashed opacity-40"
        style={{ borderColor: "#6B5744" }}
        aria-hidden="true"
      />

      {/* Empty state */}
      {visible.length === 0 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="font-serif text-2xl text-[#2C2218]/40 italic mb-2">
            A sua Box
          </p>
          <p className="text-xs text-[#6B5744]/70 font-light tracking-wide">
            Os produtos escolhidos aparecem aqui
          </p>
        </div>
      )}

      {/* Product tiles in composition */}
      {visible.map((tile, i) => {
        const pos = SLOT_POSITIONS[i % SLOT_POSITIONS.length];
        return (
          <div
            key={tile.key}
            className="absolute item-pop w-[22%] aspect-square shadow-sm overflow-hidden border border-white/60"
            style={{
              top: pos.top,
              left: pos.left,
              transform: `rotate(${pos.rotate})`,
              zIndex: pos.z,
            }}
          >
            <img
              src={tile.product.image}
              alt=""
              width={120}
              height={120}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        );
      })}

      {/* Ribbon accent */}
      <div
        className="absolute top-0 right-[18%] w-[3px] h-full opacity-50"
        style={{ backgroundColor: "#6B8F71" }}
        aria-hidden="true"
      />
      <div
        className="absolute left-0 top-[28%] h-[3px] w-full opacity-40"
        style={{ backgroundColor: "#6B8F71" }}
        aria-hidden="true"
      />

      {tiles.length > 8 && (
        <div className="absolute bottom-3 right-3 bg-[#2C2218]/80 text-white text-[10px] tracking-wider px-2 py-1 font-light">
          +{tiles.length - 8}
        </div>
      )}
    </div>
  );
}

function StepDots({ step }: { step: number }) {
  return (
    <div
      className="flex items-center justify-center gap-2 mb-10"
      aria-label={`Passo ${step} de ${STEPS.length}`}
    >
      {STEPS.map((label, i) => (
        <div key={label} className="flex items-center gap-2">
          <div className="flex flex-col items-center gap-1">
            <div
              className={`w-7 h-7 flex items-center justify-center text-xs font-light transition-all duration-300 ${
                i + 1 < step
                  ? "bg-[#6B8F71] text-white"
                  : i + 1 === step
                    ? "bg-[#2C2218] text-white"
                    : "bg-[#E8DFD0] text-[#6B5744]"
              }`}
              aria-current={i + 1 === step ? "step" : undefined}
            >
              {i + 1 < step ? <Check size={12} aria-hidden="true" /> : i + 1}
            </div>
            <span
              className={`hidden md:block text-[10px] tracking-wide font-light ${
                i + 1 === step ? "text-[#2C2218]" : "text-[#6B5744]"
              }`}
            >
              {label}
            </span>
          </div>
          {i < STEPS.length - 1 && (
            <div
              className={`hidden md:block w-10 h-px mb-4 transition-all duration-300 ${
                i + 1 < step ? "bg-[#6B8F71]" : "bg-[#E8DFD0]"
              }`}
              aria-hidden="true"
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default function BoxBuilder() {
  const { ref, inView } = useInView();
  const [step, setStep] = useState(1);
  const [state, setState] = useState<BoxState>({
    occasion: "",
    boxSize: "",
    selectedProducts: [],
    personalization: {
      message: "",
      recipientName: "",
      senderName: "",
      packagingColor: "creme",
      notes: "",
    },
  });
  const [toast, setToast] = useState<string | null>(null);
  const [errors, setErrors] = useState<string[]>([]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2200);
  };

  const totalItems = state.selectedProducts.reduce((s, p) => s + p.qty, 0);
  const selectedSize = boxSizes.find((b) => b.id === state.boxSize);
  const totalPrice =
    (selectedSize?.price ?? 0) +
    state.selectedProducts.reduce((s, p) => s + p.product.price * p.qty, 0);

  const updateQty = (product: Product, delta: number) => {
    setState((prev) => {
      const existing = prev.selectedProducts.find(
        (p) => p.product.id === product.id
      );
      const currentTotal = prev.selectedProducts.reduce((s, p) => s + p.qty, 0);
      const max = boxSizes.find((b) => b.id === prev.boxSize)?.maxItems ?? 99;

      if (!existing && delta > 0) {
        if (currentTotal >= max) {
          showToast(`Limite da Box ${selectedSize?.label ?? ""} atingido`);
          return prev;
        }
        showToast(`${product.name} adicionado`);
        return {
          ...prev,
          selectedProducts: [...prev.selectedProducts, { product, qty: 1 }],
        };
      }
      if (existing) {
        const newQty = existing.qty + delta;
        if (delta > 0 && currentTotal >= max) {
          showToast(`Limite da Box atingido`);
          return prev;
        }
        if (newQty <= 0) {
          return {
            ...prev,
            selectedProducts: prev.selectedProducts.filter(
              (p) => p.product.id !== product.id
            ),
          };
        }
        return {
          ...prev,
          selectedProducts: prev.selectedProducts.map((p) =>
            p.product.id === product.id ? { ...p, qty: newQty } : p
          ),
        };
      }
      return prev;
    });
  };

  const validate = (): boolean => {
    const errs: string[] = [];
    if (step === 1 && !state.occasion)
      errs.push("Por favor selecione uma ocasião.");
    if (step === 2 && !state.boxSize)
      errs.push("Por favor escolha o tamanho da Box.");
    if (step === 3 && state.selectedProducts.length === 0)
      errs.push("Adicione pelo menos um produto à sua Box.");
    setErrors(errs);
    return errs.length === 0;
  };

  const next = () => {
    if (validate()) {
      setErrors([]);
      setStep((s) => Math.min(s + 1, 5));
    }
  };
  const back = () => {
    setErrors([]);
    setStep((s) => Math.max(s - 1, 1));
  };

  const handleSend = () => {
    const msg = buildMessage(state);
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const reset = () => {
    setState({
      occasion: "",
      boxSize: "",
      selectedProducts: [],
      personalization: {
        message: "",
        recipientName: "",
        senderName: "",
        packagingColor: "creme",
        notes: "",
      },
    });
    setStep(1);
    setErrors([]);
  };

  return (
    <section
      id="monte"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 lg:py-36 bg-[#FAF8F3] relative"
      aria-labelledby="builder-title"
    >
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-24 right-5 z-50 bg-[#2C2218] text-white text-sm font-light px-5 py-3 shadow-lg flex items-center gap-3"
        >
          <Check size={14} className="text-[#6B8F71]" aria-hidden="true" />
          {toast}
        </div>
      )}

      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-12">
        <div className="text-center mb-12">
          <p
            className={`text-[#6B8F71] text-[11px] tracking-[0.25em] uppercase font-medium mb-4 fade-up ${inView ? "in-view" : ""}`}
          >
            Configurador
          </p>
          <h2
            id="builder-title"
            className={`font-serif text-4xl lg:text-5xl text-[#2C2218] mb-4 fade-up stagger-1 ${inView ? "in-view" : ""}`}
          >
            Monte a sua Encanto Box.
          </h2>
          <p
            className={`text-[#6B5744] font-light fade-up stagger-2 ${inView ? "in-view" : ""}`}
          >
            Escolha os pequenos detalhes. Nós transformamos tudo em Encanto.
          </p>
        </div>

        <div
          className={`bg-white border border-[#E8DFD0] p-6 sm:p-8 lg:p-12 shadow-[0_4px_40px_rgba(44,34,24,0.04)] scale-in ${inView ? "in-view" : ""}`}
        >
          <StepDots step={step} />

          {errors.length > 0 && (
            <div
              role="alert"
              className="mb-6 bg-[#FDF6F4] border border-[#E8C5B5] px-4 py-3 text-sm text-[#6B5744] font-light"
            >
              {errors.map((e) => (
                <p key={e}>{e}</p>
              ))}
            </div>
          )}

          {/* Step 1 – Occasion */}
          {step === 1 && (
            <fieldset>
              <legend className="font-serif text-2xl text-[#2C2218] mb-8 block w-full">
                Qual é a ocasião?
              </legend>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {occasions.map((occ) => (
                  <button
                    key={occ.id}
                    type="button"
                    onClick={() =>
                      setState((s) => ({ ...s, occasion: occ.id }))
                    }
                    aria-pressed={state.occasion === occ.id}
                    className={`flex flex-col items-center gap-2 py-5 px-3 border text-center transition-all duration-200 min-h-[88px] ${
                      state.occasion === occ.id
                        ? "border-[#6B8F71] bg-[#6B8F71]/5 text-[#2C2218]"
                        : "border-[#E8DFD0] text-[#6B5744] hover:border-[#6B8F71]/50"
                    }`}
                  >
                    <span className="text-[#6B8F71]" aria-hidden="true">
                      {(() => {
                        const Icon =
                          OCCASION_ICONS[occ.id as OccasionIconId] ??
                          OCCASION_ICONS["sem-ocasiao"];
                        return <Icon size={22} />;
                      })()}
                    </span>
                    <span className="text-xs tracking-wide font-light">
                      {occ.label}
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {/* Step 2 – Box size */}
          {step === 2 && (
            <fieldset>
              <legend className="font-serif text-2xl text-[#2C2218] mb-8 block w-full">
                Que tamanho de Box prefere?
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {boxSizes.map((size) => (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() =>
                      setState((s) => ({ ...s, boxSize: size.id }))
                    }
                    aria-pressed={state.boxSize === size.id}
                    className={`flex flex-col items-start gap-1 p-6 border text-left transition-all duration-200 ${
                      state.boxSize === size.id
                        ? "border-[#6B8F71] bg-[#6B8F71]/5"
                        : "border-[#E8DFD0] hover:border-[#6B8F71]/50"
                    }`}
                  >
                    <span className="text-[#6B8F71] mb-2" aria-hidden="true">
                      {(() => {
                        const Icon =
                          BOX_SIZE_ICONS[size.id as BoxSizeIconId] ??
                          BOX_SIZE_ICONS.media;
                        return <Icon size={28} />;
                      })()}
                    </span>
                    <span className="font-serif text-lg text-[#2C2218]">
                      {size.label}
                    </span>
                    <span className="text-xs text-[#6B5744] font-light">
                      {size.description}
                    </span>
                    <span className="text-xs text-[#C4A882] font-light mt-1">
                      +€{size.price.toFixed(2).replace(".", ",")} embalagem
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {/* Step 3 – Products + visual box */}
          {step === 3 && (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <h3 className="font-serif text-2xl text-[#2C2218]">
                  Escolha os produtos
                </h3>
                <span
                  className="text-sm text-[#6B8F71] font-light bg-[#6B8F71]/10 px-3 py-1.5 self-start"
                  aria-live="polite"
                >
                  {totalItems} produto{totalItems !== 1 ? "s" : ""} selecionado
                  {totalItems !== 1 ? "s" : ""}
                  {selectedSize && selectedSize.maxItems < 99
                    ? ` · máx. ${selectedSize.maxItems}`
                    : ""}
                </span>
              </div>

              <div className="grid lg:grid-cols-[1fr_280px] gap-6 mb-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[420px] overflow-y-auto pr-1">
                  {builderProducts.map((product) => {
                    const sel = state.selectedProducts.find(
                      (p) => p.product.id === product.id
                    );
                    return (
                      <div
                        key={product.id}
                        className={`flex items-center gap-3 p-3 border transition-colors duration-200 ${
                          sel
                            ? "border-[#6B8F71]/60 bg-[#6B8F71]/[0.03]"
                            : "border-[#E8DFD0] hover:border-[#6B8F71]/40"
                        }`}
                      >
                        <img
                          src={product.image}
                          alt={product.imageAlt}
                          width={56}
                          height={56}
                          loading="lazy"
                          className="w-14 h-14 object-cover flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-serif text-[#2C2218] truncate">
                            {product.name}
                          </p>
                          <p className="text-xs text-[#C4A882] font-light">
                            €{product.price.toFixed(2).replace(".", ",")}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 flex-shrink-0">
                          {sel ? (
                            <>
                              <button
                                type="button"
                                onClick={() => updateQty(product, -1)}
                                aria-label={`Remover uma unidade de ${product.name}`}
                                className="w-8 h-8 flex items-center justify-center border border-[#E8DFD0] text-[#6B5744] hover:border-[#6B8F71] transition-colors"
                              >
                                <Minus size={12} aria-hidden="true" />
                              </button>
                              <span className="w-5 text-center text-sm text-[#2C2218] font-light">
                                {sel.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQty(product, 1)}
                                aria-label={`Adicionar mais ${product.name}`}
                                className="w-8 h-8 flex items-center justify-center bg-[#6B8F71] text-white hover:bg-[#5A7A60] transition-colors"
                              >
                                <Plus size={12} aria-hidden="true" />
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => updateQty(product, 1)}
                              aria-label={`Adicionar ${product.name}`}
                              className="w-8 h-8 flex items-center justify-center border border-[#E8DFD0] text-[#6B5744] hover:border-[#6B8F71] hover:text-[#6B8F71] transition-colors"
                            >
                              <Plus size={12} aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Sticky visual composition */}
                <div className="lg:sticky lg:top-24 self-start">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#6B5744] font-light mb-3">
                    A sua composição
                  </p>
                  <VisualBox
                    selected={state.selectedProducts}
                    packagingColor={state.personalization.packagingColor}
                  />
                  {state.selectedProducts.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {state.selectedProducts.map((s) => (
                        <button
                          key={s.product.id}
                          type="button"
                          onClick={() => updateQty(s.product, -s.qty)}
                          className="flex items-center gap-1 bg-[#F0EBE0] px-2 py-1 text-[11px] text-[#2C2218] font-light hover:bg-[#E8DFD0] transition-colors"
                          aria-label={`Remover ${s.product.name}`}
                        >
                          {s.product.name}
                          {s.qty > 1 && (
                            <span className="text-[#6B8F71]">×{s.qty}</span>
                          )}
                          <X size={10} className="opacity-50" aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  )}
                  <p className="mt-3 font-serif text-xl text-[#2C2218]">
                    €{totalPrice.toFixed(2).replace(".", ",")}
                    <span className="text-[10px] text-[#C4A882] font-sans font-light ml-2 tracking-wide">
                      estimado
                    </span>
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Step 4 – Personalization */}
          {step === 4 && (
            <div>
              <h3 className="font-serif text-2xl text-[#2C2218] mb-8">
                Personalize a sua Box
              </h3>
              <div className="grid lg:grid-cols-[1fr_240px] gap-8">
                <div className="grid gap-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="recipient"
                        className="block text-[11px] tracking-[0.18em] uppercase text-[#6B5744] font-light mb-2"
                      >
                        Nome de quem recebe
                      </label>
                      <input
                        id="recipient"
                        type="text"
                        autoComplete="name"
                        value={state.personalization.recipientName}
                        onChange={(e) =>
                          setState((s) => ({
                            ...s,
                            personalization: {
                              ...s.personalization,
                              recipientName: e.target.value,
                            },
                          }))
                        }
                        placeholder="Ex: Maria"
                        className="w-full border border-[#E8DFD0] bg-[#FAF8F3] px-4 py-3 text-sm text-[#2C2218] font-light focus:border-[#6B8F71] focus:outline-none transition-colors min-h-[48px]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="sender"
                        className="block text-[11px] tracking-[0.18em] uppercase text-[#6B5744] font-light mb-2"
                      >
                        Nome de quem envia
                      </label>
                      <input
                        id="sender"
                        type="text"
                        autoComplete="name"
                        value={state.personalization.senderName}
                        onChange={(e) =>
                          setState((s) => ({
                            ...s,
                            personalization: {
                              ...s.personalization,
                              senderName: e.target.value,
                            },
                          }))
                        }
                        placeholder="Ex: João"
                        className="w-full border border-[#E8DFD0] bg-[#FAF8F3] px-4 py-3 text-sm text-[#2C2218] font-light focus:border-[#6B8F71] focus:outline-none transition-colors min-h-[48px]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-[11px] tracking-[0.18em] uppercase text-[#6B5744] font-light mb-2"
                    >
                      Mensagem no cartão
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      value={state.personalization.message}
                      onChange={(e) =>
                        setState((s) => ({
                          ...s,
                          personalization: {
                            ...s.personalization,
                            message: e.target.value,
                          },
                        }))
                      }
                      placeholder="Escreva aqui a mensagem especial…"
                      className="w-full border border-[#E8DFD0] bg-[#FAF8F3] px-4 py-3 text-sm text-[#2C2218] font-light focus:border-[#6B8F71] focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <div>
                    <p
                      id="packaging-label"
                      className="block text-[11px] tracking-[0.18em] uppercase text-[#6B5744] font-light mb-3"
                    >
                      Cor / estilo da embalagem
                    </p>
                    <div
                      className="flex gap-3 flex-wrap"
                      role="group"
                      aria-labelledby="packaging-label"
                    >
                      {packagingColors.map((pc) => (
                        <button
                          key={pc.id}
                          type="button"
                          onClick={() =>
                            setState((s) => ({
                              ...s,
                              personalization: {
                                ...s.personalization,
                                packagingColor: pc.id,
                              },
                            }))
                          }
                          aria-pressed={
                            state.personalization.packagingColor === pc.id
                          }
                          aria-label={pc.label}
                          className="flex flex-col items-center gap-1.5 group"
                        >
                          <div
                            className={`w-10 h-10 border-2 transition-all duration-200 ${
                              state.personalization.packagingColor === pc.id
                                ? "border-[#6B8F71] scale-110"
                                : "border-transparent group-hover:border-[#C4A882]"
                            }`}
                            style={{ backgroundColor: pc.color }}
                          />
                          <span className="text-[10px] text-[#6B5744] font-light whitespace-nowrap">
                            {pc.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="notes"
                      className="block text-[11px] tracking-[0.18em] uppercase text-[#6B5744] font-light mb-2"
                    >
                      Observações especiais{" "}
                      <span className="normal-case tracking-normal">
                        (opcional)
                      </span>
                    </label>
                    <textarea
                      id="notes"
                      rows={2}
                      value={state.personalization.notes}
                      onChange={(e) =>
                        setState((s) => ({
                          ...s,
                          personalization: {
                            ...s.personalization,
                            notes: e.target.value,
                          },
                        }))
                      }
                      placeholder="Alergias, pedidos especiais, data de entrega…"
                      className="w-full border border-[#E8DFD0] bg-[#FAF8F3] px-4 py-3 text-sm text-[#2C2218] font-light focus:border-[#6B8F71] focus:outline-none transition-colors resize-none"
                    />
                  </div>
                </div>

                <div className="hidden lg:block">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#6B5744] font-light mb-3">
                    Pré-visualização
                  </p>
                  <VisualBox
                    selected={state.selectedProducts}
                    packagingColor={state.personalization.packagingColor}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 5 – Summary */}
          {step === 5 && (
            <div>
              <h3 className="font-serif text-2xl text-[#2C2218] mb-8">
                Resumo da sua Box
              </h3>

              <div className="grid lg:grid-cols-2 gap-8 mb-8">
                <VisualBox
                  selected={state.selectedProducts}
                  packagingColor={state.personalization.packagingColor}
                />

                <div className="bg-[#F0EBE0] border border-[#E8DFD0] p-6">
                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#6B5744] font-light mb-4">
                    Detalhes
                  </p>
                  <div className="space-y-2 text-sm font-light text-[#2C2218] mb-6">
                    <p>
                      <span className="text-[#6B5744]">Ocasião: </span>
                      {occasions.find((o) => o.id === state.occasion)?.label}
                    </p>
                    <p>
                      <span className="text-[#6B5744]">Tamanho: </span>
                      {boxSizes.find((b) => b.id === state.boxSize)?.label}
                    </p>
                    <p>
                      <span className="text-[#6B5744]">Embalagem: </span>
                      {
                        packagingColors.find(
                          (c) =>
                            c.id === state.personalization.packagingColor
                        )?.label
                      }
                    </p>
                    {state.personalization.recipientName && (
                      <p>
                        <span className="text-[#6B5744]">Para: </span>
                        {state.personalization.recipientName}
                      </p>
                    )}
                    {state.personalization.senderName && (
                      <p>
                        <span className="text-[#6B5744]">De: </span>
                        {state.personalization.senderName}
                      </p>
                    )}
                    {state.personalization.message && (
                      <p>
                        <span className="text-[#6B5744]">Mensagem: </span>
                        <em>&ldquo;{state.personalization.message}&rdquo;</em>
                      </p>
                    )}
                  </div>

                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#6B5744] font-light mb-3">
                    Produtos
                  </p>
                  <div className="space-y-1.5 mb-6">
                    {state.selectedProducts.map((s) => (
                      <div
                        key={s.product.id}
                        className="flex justify-between text-sm font-light text-[#2C2218]"
                      >
                        <span>
                          {s.product.name}
                          {s.qty > 1 ? ` ×${s.qty}` : ""}
                        </span>
                        <span className="text-[#6B5744]">
                          €{(s.product.price * s.qty).toFixed(2).replace(".", ",")}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-[#E8DFD0] flex justify-between items-baseline">
                    <p className="text-xs text-[#6B5744] font-light">
                      Total estimado
                    </p>
                    <p className="font-serif text-2xl text-[#2C2218]">
                      €{totalPrice.toFixed(2).replace(".", ",")}
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-sm text-[#6B5744] font-light mb-6 leading-relaxed">
                Ao clicar em{" "}
                <strong className="font-medium text-[#2C2218]">
                  &ldquo;Finalizar no WhatsApp&rdquo;
                </strong>
                , será aberta uma conversa com a Encanto Box com todos os
                detalhes da sua encomenda já preenchidos.
              </p>

              <button
                type="button"
                onClick={handleSend}
                className="w-full py-4 bg-[#25D366] text-white text-[11px] tracking-[0.18em] uppercase font-medium hover:bg-[#1ebc57] transition-colors duration-300 flex items-center justify-center gap-3 mb-3 min-h-[52px]"
              >
                <IconWhatsApp size={20} />
                Finalizar no WhatsApp
              </button>
              <button
                type="button"
                onClick={reset}
                className="w-full py-3 border border-[#E8DFD0] text-[11px] tracking-[0.18em] uppercase text-[#6B5744] font-light hover:border-[#C4A882] transition-colors min-h-[44px]"
              >
                Começar de novo
              </button>
            </div>
          )}

          {step < 5 && (
            <div className="flex justify-between mt-10 pt-6 border-t border-[#E8DFD0]">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={back}
                  className="flex items-center gap-2 text-sm text-[#6B5744] font-light hover:text-[#2C2218] transition-colors min-h-[44px] px-2"
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                  Anterior
                </button>
              ) : (
                <div />
              )}
              <button
                type="button"
                onClick={next}
                className="flex items-center gap-2 px-6 py-3 bg-[#2C2218] text-white text-[11px] tracking-[0.18em] uppercase font-medium hover:bg-[#6B8F71] transition-colors duration-300 min-h-[48px]"
              >
                {step === 4 ? "Ver resumo" : "Continuar"}
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        <p className="text-center text-[11px] text-[#C4A882] font-light mt-6 tracking-wide">
          Valores sujeitos a confirmação no momento da encomenda.
        </p>
      </div>
    </section>
  );
}
