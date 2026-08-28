import { useCallback, useEffect, useId, useRef, useState } from "react";
import { IconCookie } from "./ui/Icons";
import {
  COOKIE_EVENT,
  DEFAULT_PREFS,
  loadCookiePrefs,
  saveCookiePrefs,
  type CookiePreferences,
} from "../lib/cookies";

export default function CookieConsent() {
  const [ready, setReady] = useState(false);
  const [bannerOpen, setBannerOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [prefs, setPrefs] = useState<CookiePreferences>(DEFAULT_PREFS);
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const existing = loadCookiePrefs();
    if (existing) {
      setPrefs(existing);
      setBannerOpen(false);
    } else {
      setBannerOpen(true);
    }
    setReady(true);

    const onOpen = () => {
      setPanelOpen(true);
      setBannerOpen(false);
    };
    window.addEventListener(COOKIE_EVENT, onOpen);
    return () => window.removeEventListener(COOKIE_EVENT, onOpen);
  }, []);

  const persist = useCallback((next: CookiePreferences) => {
    saveCookiePrefs(next);
    setPrefs(next);
    setBannerOpen(false);
    setPanelOpen(false);
  }, []);

  const acceptAll = () =>
    persist({ necessary: true, analytics: true, marketing: true });
  const rejectOptional = () =>
    persist({ necessary: true, analytics: false, marketing: false });
  const saveCustom = () => persist(prefs);

  useEffect(() => {
    if (!panelOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPanelOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const first = panelRef.current?.querySelector<HTMLElement>(
      "button, [href], input"
    );
    first?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [panelOpen]);

  if (!ready) return null;

  return (
    <>
      {/* Discreet floating cookie control */}
      <button
        type="button"
        onClick={() => {
          setPanelOpen(true);
          setBannerOpen(false);
        }}
        className="fixed bottom-5 left-5 z-[60] w-11 h-11 flex items-center justify-center rounded-full bg-[#FAF8F3]/95 border border-[#E8DFD0] text-[#6B5744] shadow-[0_4px_20px_rgba(44,34,24,0.08)] hover:text-[#6B8F71] hover:border-[#6B8F71]/40 transition-all duration-300 backdrop-blur-sm"
        aria-label="Gerir preferências de cookies"
        title="Cookies"
      >
        <IconCookie size={18} />
      </button>

      {/* First-visit banner */}
      {bannerOpen && !panelOpen && (
        <div
          role="dialog"
          aria-label="Consentimento de cookies"
          className="fixed bottom-0 inset-x-0 z-[70] p-4 sm:p-6 pointer-events-none"
        >
          <div className="max-w-3xl mx-auto pointer-events-auto bg-[#FAF8F3]/98 border border-[#E8DFD0] shadow-[0_-8px_40px_rgba(44,34,24,0.1)] backdrop-blur-md px-5 sm:px-8 py-5 sm:py-6">
            <div className="flex flex-col sm:flex-row gap-5 sm:items-center">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <IconCookie size={16} className="text-[#6B8F71]" />
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#6B8F71] font-medium">
                    Cookies
                  </p>
                </div>
                <p className="text-sm text-[#6B5744] font-light leading-relaxed">
                  Utilizamos cookies essenciais para o funcionamento do site e,
                  com o seu consentimento, cookies de análise e marketing. Pode
                  alterar as preferências a qualquer momento.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 sm:flex-shrink-0">
                <button
                  type="button"
                  onClick={() => setPanelOpen(true)}
                  className="px-4 py-2.5 text-[11px] tracking-[0.14em] uppercase text-[#6B5744] border border-[#E8DFD0] hover:border-[#6B8F71] transition-colors min-h-[44px]"
                >
                  Personalizar
                </button>
                <button
                  type="button"
                  onClick={rejectOptional}
                  className="px-4 py-2.5 text-[11px] tracking-[0.14em] uppercase text-[#2C2218] border border-[#2C2218]/20 hover:border-[#2C2218] transition-colors min-h-[44px]"
                >
                  Recusar
                </button>
                <button
                  type="button"
                  onClick={acceptAll}
                  className="px-5 py-2.5 text-[11px] tracking-[0.14em] uppercase bg-[#6B8F71] text-white hover:bg-[#5A7A60] transition-colors min-h-[44px]"
                >
                  Aceitar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Preferences panel */}
      {panelOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-4 bg-[#2C2218]/35 backdrop-blur-[2px]"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPanelOpen(false);
          }}
        >
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="w-full max-w-md bg-[#FAF8F3] border border-[#E8DFD0] shadow-xl p-6 sm:p-8"
          >
            <div className="flex items-center gap-2 mb-2">
              <IconCookie size={18} className="text-[#6B8F71]" />
              <h2
                id={titleId}
                className="font-serif text-2xl text-[#2C2218]"
              >
                Preferências de cookies
              </h2>
            </div>
            <p className="text-sm text-[#6B5744] font-light leading-relaxed mb-6">
              Escolha que categorias pretende autorizar. Os cookies essenciais
              são sempre ativos.
            </p>

            <ul className="space-y-4 mb-8">
              <li className="flex items-start justify-between gap-4 border-b border-[#E8DFD0] pb-4">
                <div>
                  <p className="text-sm text-[#2C2218] font-medium">Essenciais</p>
                  <p className="text-xs text-[#6B5744] font-light mt-1">
                    Necessários ao funcionamento do site. Não podem ser
                    desativados.
                  </p>
                </div>
                <span className="text-[10px] tracking-widest uppercase text-[#6B8F71] pt-1">
                  Sempre
                </span>
              </li>
              <li className="flex items-start justify-between gap-4 border-b border-[#E8DFD0] pb-4">
                <div>
                  <p className="text-sm text-[#2C2218] font-medium">Análise</p>
                  <p className="text-xs text-[#6B5744] font-light mt-1">
                    Ajudam a compreender como o site é utilizado, de forma
                    agregada.
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer mt-1">
                  <span className="sr-only">Ativar cookies de análise</span>
                  <input
                    type="checkbox"
                    className="peer sr-only"
                    checked={prefs.analytics}
                    onChange={(e) =>
                      setPrefs((p) => ({ ...p, analytics: e.target.checked }))
                    }
                  />
                  <span className="w-10 h-6 bg-[#E8DFD0] peer-checked:bg-[#6B8F71] peer-focus-visible:ring-2 peer-focus-visible:ring-[#6B8F71] transition-colors relative after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:w-5 after:h-5 after:bg-white after:transition-transform peer-checked:after:translate-x-4" />
                </label>
              </li>
              <li className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-[#2C2218] font-medium">Marketing</p>
                  <p className="text-xs text-[#6B5744] font-light mt-1">
                    Permitem conteúdos e comunicações mais relevantes.
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer mt-1">
                  <span className="sr-only">Ativar cookies de marketing</span>
                  <input
                    type="checkbox"
                    className="peer sr-only"
                    checked={prefs.marketing}
                    onChange={(e) =>
                      setPrefs((p) => ({ ...p, marketing: e.target.checked }))
                    }
                  />
                  <span className="w-10 h-6 bg-[#E8DFD0] peer-checked:bg-[#6B8F71] peer-focus-visible:ring-2 peer-focus-visible:ring-[#6B8F71] transition-colors relative after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:w-5 after:h-5 after:bg-white after:transition-transform peer-checked:after:translate-x-4" />
                </label>
              </li>
            </ul>

            <div className="flex flex-col sm:flex-row gap-2">
              <button
                type="button"
                onClick={rejectOptional}
                className="flex-1 px-4 py-3 text-[11px] tracking-[0.14em] uppercase border border-[#E8DFD0] text-[#6B5744] hover:border-[#6B8F71] transition-colors min-h-[48px]"
              >
                Apenas essenciais
              </button>
              <button
                type="button"
                onClick={saveCustom}
                className="flex-1 px-4 py-3 text-[11px] tracking-[0.14em] uppercase bg-[#2C2218] text-white hover:bg-[#6B8F71] transition-colors min-h-[48px]"
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
