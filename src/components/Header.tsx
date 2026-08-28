import { useState, useEffect, useRef, useCallback } from "react";
import { Menu, X } from "lucide-react";
import { BrandWordmark } from "./ui/Botanical";

const navLinks = [
  { href: "#inicio", label: "Início" },
  { href: "#boxes", label: "Boxes" },
  { href: "#monte", label: "Monte a sua" },
  { href: "#ocasioes", label: "Ocasiões" },
  { href: "#sobre", label: "Sobre nós" },
  { href: "#contacto", label: "Contacto" },
];

export { waLink } from "../lib/whatsapp";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMenu();
        return;
      }
      if (e.key !== "Tab" || !menuRef.current) return;

      const focusable = menuRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    const firstLink = menuRef.current?.querySelector<HTMLElement>("a, button");
    firstLink?.focus();

    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen, closeMenu]);

  return (
    <header
      role="banner"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#FAF8F3]/90 backdrop-blur-md shadow-[0_1px_20px_rgba(44,34,24,0.06)] border-b border-[#E8DFD0]/50"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12 flex items-center justify-between h-16 lg:h-[4.75rem]">
        <a
          href="#inicio"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B8F71] rounded-sm"
          aria-label="Encanto Box – ir para o início"
        >
          <BrandWordmark />
        </a>

        <nav
          className="hidden lg:flex items-center gap-8"
          aria-label="Navegação principal"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] text-[#6B5744] hover:text-[#2C2218] transition-colors duration-200 tracking-[0.04em] font-light"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center">
          <a
            href="#monte"
            className="px-5 py-2.5 bg-[#6B8F71] text-white text-[11px] tracking-[0.18em] uppercase font-medium hover:bg-[#5A7A60] transition-all duration-300"
          >
            Montar minha Box
          </a>
        </div>

        <div className="flex lg:hidden items-center">
          <button
            ref={buttonRef}
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            className="text-[#2C2218] p-2 min-w-[44px] min-h-[44px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B8F71] rounded-sm"
          >
            {menuOpen ? (
              <X size={22} strokeWidth={1.5} />
            ) : (
              <Menu size={22} strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={menuRef}
        hidden={!menuOpen}
        className={`lg:hidden overflow-hidden transition-all duration-400 ease-in-out ${
          menuOpen ? "max-h-[480px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav
          className="bg-[#FAF8F3]/98 backdrop-blur-md border-t border-[#E8DFD0] px-6 py-6 flex flex-col gap-1"
          aria-label="Menu mobile"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="text-[#6B5744] hover:text-[#2C2218] text-base py-3 font-light tracking-wide border-b border-[#E8DFD0]/80 last:border-0"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#monte"
            onClick={closeMenu}
            className="mt-4 px-5 py-3.5 bg-[#6B8F71] text-white text-[11px] tracking-[0.18em] uppercase font-medium text-center min-h-[48px] flex items-center justify-center"
          >
            Montar minha Box
          </a>
        </nav>
      </div>
    </header>
  );
}
