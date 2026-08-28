import { BrandWordmark } from "./ui/Botanical";
import { waLink, WA_MESSAGES } from "../lib/whatsapp";
import { openCookieSettings } from "../lib/cookies";
import {
  IconInstagram,
  IconWhatsApp,
  IconMapPin,
  IconBook,
  IconCookie,
} from "./ui/Icons";

const WA_GENERAL = waLink(WA_MESSAGES.general);
const LIVRO_RECLAMACOES = "https://www.livroreclamacoes.pt/";

const navLinks = [
  { href: "#inicio", label: "Início" },
  { href: "#boxes", label: "Boxes" },
  { href: "#monte", label: "Monte a sua" },
  { href: "#ocasioes", label: "Ocasiões" },
  { href: "#sobre", label: "Sobre nós" },
  { href: "#faq", label: "Perguntas frequentes" },
  { href: "#contacto", label: "Contacto" },
];

export default function Footer() {
  return (
    <footer
      className="bg-[#2C2218] text-white"
      role="contentinfo"
      aria-label="Rodapé"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
          <div>
            <a
              href="#inicio"
              className="inline-block mb-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B8F71] rounded-sm"
              aria-label="Encanto Box"
            >
              <BrandWordmark inverted />
            </a>
            <p className="text-white/50 text-sm font-light italic mb-6 font-serif text-base">
              &ldquo;Cada detalhe encanta.&rdquo;
            </p>
            <div className="flex items-center gap-1.5 text-white/50 text-sm font-light mb-2">
              <IconMapPin size={14} className="flex-shrink-0 opacity-70" />
              <span>Coimbra, Portugal</span>
            </div>
            <div className="flex gap-4 mt-6">
              <a
                href="https://www.instagram.com/encanto.box.pt/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 hover:text-[#C4A882] transition-colors duration-200 p-1"
                aria-label="Instagram da Encanto Box"
              >
                <IconInstagram size={18} />
              </a>
              <a
                href={WA_GENERAL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 hover:text-[#C4A882] transition-colors duration-200 p-1"
                aria-label="WhatsApp da Encanto Box"
              >
                <IconWhatsApp size={18} />
              </a>
            </div>
          </div>

          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-white/30 font-light mb-6">
              Navegar
            </p>
            <nav aria-label="Links do rodapé">
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-white/60 hover:text-white text-sm font-light transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-white/30 font-light mb-6">
              Contacto
            </p>
            <div className="space-y-4">
              <a
                href={WA_GENERAL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/60 hover:text-white text-sm font-light transition-colors duration-200"
              >
                <IconWhatsApp size={16} className="flex-shrink-0" />
                +351 924 698 163
              </a>
              <a
                href="https://www.instagram.com/encanto.box.pt/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/60 hover:text-white text-sm font-light transition-colors duration-200"
              >
                <IconInstagram size={16} />
                @encanto.box.pt
              </a>
            </div>

            <div className="mt-8">
              <a
                href="#monte"
                className="inline-block px-6 py-3 border border-white/20 text-white text-[11px] tracking-[0.18em] uppercase font-light hover:bg-white/5 hover:border-[#C4A882] transition-all duration-200"
              >
                Montar minha Box
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Legal + Livro de Reclamações */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12 py-6 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <a
              href={LIVRO_RECLAMACOES}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-white/55 hover:text-[#C4A882] text-sm font-light transition-colors duration-200 group"
              aria-label="Livro de Reclamações Eletrónico — abrir portal oficial"
            >
              <IconBook
                size={18}
                className="opacity-70 group-hover:opacity-100"
              />
              <span>Livro de Reclamações</span>
            </a>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <a
                href="#privacidade"
                className="text-white/35 hover:text-white/70 text-xs font-light transition-colors"
              >
                Política de Privacidade
              </a>
              <a
                href="#termos"
                className="text-white/35 hover:text-white/70 text-xs font-light transition-colors"
              >
                Termos e Condições
              </a>
              <button
                type="button"
                onClick={openCookieSettings}
                className="inline-flex items-center gap-1.5 text-white/35 hover:text-white/70 text-xs font-light transition-colors"
              >
                <IconCookie size={13} />
                Cookies
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2 border-t border-white/5">
            <p className="text-white/25 text-xs font-light">
              © {new Date().getFullYear()} Encanto Box. Coimbra, Portugal.
            </p>
            <p className="text-white/25 text-xs font-light">
              Desenvolvido pela{" "}
              <a
                href="https://afdigitalweb.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/45 hover:text-[#C4A882] transition-colors underline-offset-2 hover:underline"
              >
                AfDigital — Soluções Tecnológicas
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
