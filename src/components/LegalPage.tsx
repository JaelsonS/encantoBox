import { useEffect } from "react";
import {
  LEGAL_UPDATED,
  privacySections,
  termsSections,
} from "../data/legal";
import { BotanicalDivider } from "./ui/Botanical";

export type LegalDoc = "privacy" | "terms";

const meta: Record<
  LegalDoc,
  { eyebrow: string; title: string; lead: string; sections: typeof privacySections }
> = {
  privacy: {
    eyebrow: "Dados pessoais",
    title: "Política de Privacidade",
    lead: "Transparência sobre como a Encanto Box trata os seus dados, em conformidade com o RGPD e a legislação portuguesa.",
    sections: privacySections,
  },
  terms: {
    eyebrow: "Condições de utilização",
    title: "Termos e Condições",
    lead: "Regras que regem o uso do website e as encomendas de Boxes e presentes Encanto Box.",
    sections: termsSections,
  },
};

export default function LegalPage({ doc }: { doc: LegalDoc }) {
  const page = meta[doc];

  useEffect(() => {
    window.scrollTo(0, 0);
    const prev = document.title;
    document.title = `${page.title} | Encanto Box`;
    return () => {
      document.title = prev;
    };
  }, [doc, page.title]);

  return (
    <section
      id={doc === "privacy" ? "privacidade" : "termos"}
      className="bg-[#FAF8F3] min-h-[70vh]"
      aria-labelledby="legal-title"
    >
      <div className="border-b border-[#E8DFD0] bg-[#F0EBE0]/60">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-12 py-10 lg:py-14">
          <a
            href="#inicio"
            className="inline-flex items-center gap-2 text-[#6B8F71] text-xs tracking-[0.18em] uppercase font-medium hover:text-[#5A7A60] transition-colors mb-8"
          >
            <span aria-hidden="true">←</span>
            Voltar ao início
          </a>
          <p className="text-[#6B8F71] text-[11px] tracking-[0.25em] uppercase font-medium mb-4">
            {page.eyebrow}
          </p>
          <h1
            id="legal-title"
            className="font-serif text-4xl lg:text-5xl text-[#2C2218] leading-tight mb-5"
          >
            {page.title}
          </h1>
          <BotanicalDivider className="justify-start max-w-xs mb-6" />
          <p className="text-[#6B5744] font-light leading-relaxed max-w-xl">
            {page.lead}
          </p>
          <p className="mt-6 text-xs text-[#C4A882] tracking-wide font-light">
            Última atualização: {LEGAL_UPDATED}
          </p>
        </div>
      </div>

      <article className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-12 py-12 lg:py-16">
        <div className="space-y-10">
          {page.sections.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`h-${section.id}`}>
              <h2
                id={`h-${section.id}`}
                className="font-serif text-2xl text-[#2C2218] mb-4"
              >
                {section.title}
              </h2>
              <div className="space-y-3">
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 48)}
                    className="text-[#6B5744] font-light leading-relaxed text-[15px]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-[#E8DFD0] flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
          <p className="text-sm text-[#6B5744] font-light">
            {doc === "privacy" ? (
              <>
                Ver também os{" "}
                <a
                  href="#termos"
                  className="text-[#6B8F71] underline underline-offset-4 decoration-[#6B8F71]/40 hover:text-[#5A7A60]"
                >
                  Termos e Condições
                </a>
                .
              </>
            ) : (
              <>
                Ver também a{" "}
                <a
                  href="#privacidade"
                  className="text-[#6B8F71] underline underline-offset-4 decoration-[#6B8F71]/40 hover:text-[#5A7A60]"
                >
                  Política de Privacidade
                </a>
                .
              </>
            )}
          </p>
          <a
            href="#inicio"
            className="inline-flex justify-center px-6 py-3 border border-[#2C2218]/20 text-[#2C2218] text-[11px] tracking-[0.18em] uppercase font-medium hover:border-[#6B8F71] hover:text-[#6B8F71] transition-all"
          >
            Voltar ao site
          </a>
        </div>

        <p className="mt-10 text-xs text-[#C4A882] font-light leading-relaxed">
          Documento elaborado para a Encanto Box no contexto da legislação
          portuguesa e do RGPD. Em caso de dúvida jurídica específica, a
          proprietária deve validar o texto com assessoria legal antes de o
          considerar definitivo.
        </p>
      </article>
    </section>
  );
}

export function legalDocFromHash(hash: string): LegalDoc | null {
  if (hash === "#privacidade") return "privacy";
  if (hash === "#termos") return "terms";
  return null;
}
