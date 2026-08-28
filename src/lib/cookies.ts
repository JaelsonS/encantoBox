export type CookiePreferences = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
};

export const COOKIE_STORAGE_KEY = "encanto-cookie-prefs";
export const COOKIE_EVENT = "encanto:open-cookies";

export const DEFAULT_PREFS: CookiePreferences = {
  necessary: true,
  analytics: false,
  marketing: false,
};

export function loadCookiePrefs(): CookiePreferences | null {
  try {
    const raw = localStorage.getItem(COOKIE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
    return {
      necessary: true,
      analytics: Boolean(parsed.analytics),
      marketing: Boolean(parsed.marketing),
    };
  } catch {
    return null;
  }
}

export function saveCookiePrefs(prefs: CookiePreferences) {
  localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(prefs));
}

export function openCookieSettings() {
  window.dispatchEvent(new CustomEvent(COOKIE_EVENT));
}
