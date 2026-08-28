import { useState } from "react";
import { useInView } from "../hooks/useInView";
import { BotanicalDivider } from "./ui/Botanical";
import { waLink, WA_MESSAGES } from "../lib/whatsapp";

const WA_GENERAL = waLink(WA_MESSAGES.general);

const faqs = [
  {
    question: "Como faço uma encomenda?",
    answer:
      "Pode montar a sua Box no site ou contactar-nos diretamente pelo WhatsApp. Confirmamos juntos os detalhes, o prazo e o valor antes de avançar — sem surpresas.",
  },
  {
    question: "Quanto tempo demora a preparar uma Box?",
    answer:
      "A maioria das Boxes fica pronta em 24 a 72 horas, consoante a personalização e a disponibilidade dos produtos. Em datas especiais (Natal, Dia da Mãe, São Valentim) recomendamos encomendar com antecedência.",
  },
  {
    question: "Fazem entregas em Coimbra?",
    answer:
      "Sim. Entregamos em Coimbra e arredores. Também podemos combinar levantamento. Fora da zona, falamos consigo pelo WhatsApp para encontrar a melhor opção de envio.",
  },
  {
    question: "Posso personalizar a mensagem e o conteúdo?",
    answer:
      "Claro. Cada Box pode incluir uma mensagem escrita à mão, o nome de quem recebe e a seleção de produtos que preferir. É exatamente para isso que existe o configurador «Monte a sua Box».",
  },
  {
    question: "Os preços no site são finais?",
    answer:
      "Os valores apresentados são demonstrativos e orientativos. O preço final depende dos produtos escolhidos, do tamanho da Box e de extras (balão, cartão, embalagem especial). Confirmamos sempre consigo no WhatsApp antes de fechar a encomenda.",
  },
  {
    question: "Que formas de pagamento aceitam?",
    answer:
      "Combinamos o pagamento no momento da confirmação da encomenda, normalmente por MB Way, transferência bancária ou outro método acordado. Detalhamos tudo de forma clara antes de iniciar a preparação.",
  },
  {
    question: "As Boxes são adequadas para empresas?",
    answer:
      "Sim. Preparamos presentes corporativos, kits de agradecimento e Boxes para eventos, com identidade cuidada e opção de personalização em quantidade. Fale connosco na secção Empresas ou pelo WhatsApp.",
  },
  {
    question: "Posso encomendar para outra cidade ou outra pessoa?",
    answer:
      "Sim. Indique-nos o destinatário, a morada e a data desejada. Tratamos do resto com o mesmo cuidado — para que quem recebe sinta que a Box foi pensada especialmente para si.",
  },
  {
    question: "E se quiser algo que não está no catálogo?",
    answer:
      "Estamos abertos a pedidos especiais. Conte-nos a ocasião, o orçamento e o estilo que imagina. Sempre que possível, criamos uma combinação única para o seu momento.",
  },
  {
    question: "Como posso falar convosco?",
    answer:
      "O caminho mais rápido é o WhatsApp (+351 924 698 163) ou o Instagram @encanto.box.pt. Respondemos com carinho e ajudamos a encontrar a Box certa.",
  },
];

function PlusMinus({ open }: { open: boolean }) {
  return (
    <span
      className="relative flex-shrink-0 w-8 h-8 flex items-center justify-center text-[#6B8F71]"
      aria-hidden="true"
    >
      <span className="absolute w-3.5 h-px bg-current transition-transform duration-300" />
      <span
        className={`absolute w-px h-3.5 bg-current transition-transform duration-300 ${
          open ? "scale-y-0" : "scale-y-100"
        }`}
      />
    </span>
  );
}

export default function FAQ() {
  const { ref, inView } = useInView();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 lg:py-36 bg-[#F0EBE0]"
      aria-labelledby="faq-title"
    >
      <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-12">
        <div className="text-center mb-12 lg:mb-16">
          <p
            className={`text-[#6B8F71] text-[11px] tracking-[0.25em] uppercase font-medium mb-4 fade-up ${inView ? "in-view" : ""}`}
          >
            Perguntas frequentes
          </p>
          <h2
            id="faq-title"
            className={`font-serif text-4xl lg:text-5xl text-[#2C2218] mb-5 fade-up stagger-1 ${inView ? "in-view" : ""}`}
          >
            Ainda tem dúvidas?
          </h2>
          <BotanicalDivider
            className={`justify-center fade-up stagger-2 ${inView ? "in-view" : ""}`}
          />
          <p
            className={`mt-6 text-[#6B5744] font-light max-w-md mx-auto fade-up stagger-3 ${inView ? "in-view" : ""}`}
          >
            Respostas claras sobre encomendas, prazos, entregas e personalização.
          </p>
        </div>

        <div
          className={`fade-up stagger-4 ${inView ? "in-view" : ""}`}
          role="list"
        >
          {faqs.map((item, i) => {
            const open = openIndex === i;
            const panelId = `faq-panel-${i}`;
            const buttonId = `faq-button-${i}`;

            return (
              <div
                key={item.question}
                role="listitem"
                className="border-b border-[#2C2218]/10 last:border-b-0"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? null : i)}
                    className="w-full flex items-start justify-between gap-4 py-5 text-left group"
                  >
                    <span className="font-serif text-lg sm:text-xl text-[#2C2218] leading-snug group-hover:text-[#6B8F71] transition-colors duration-200">
                      {item.question}
                    </span>
                    <PlusMinus open={open} />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!open}
                  className={open ? "pb-6 pr-10" : undefined}
                >
                  {open && (
                    <p className="text-[#6B5744] font-light leading-relaxed text-[15px]">
                      {item.answer}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <p
          className={`mt-12 text-center text-sm text-[#6B5744] font-light fade-up stagger-5 ${inView ? "in-view" : ""}`}
        >
          Não encontrou o que procurava?{" "}
          <a
            href={WA_GENERAL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#6B8F71] hover:text-[#5A7A60] underline underline-offset-4 decoration-[#6B8F71]/40"
          >
            Fale connosco no WhatsApp
          </a>
          .
        </p>
      </div>
    </section>
  );
}
