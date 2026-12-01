import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { dict, meta, type Dict, type Lang } from "../i18n";

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dict;
};

const LanguageContext = createContext<Ctx | null>(null);

/** Sprache aus der Adresse: /en/ → Englisch, sonst Deutsch. */
function langFromPath(): Lang {
  if (typeof window === "undefined") return "de";
  return window.location.pathname.startsWith("/en") ? "en" : "de";
}

function pathFor(lang: Lang) {
  return lang === "en" ? "/en/" : "/";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(langFromPath);

  // Zurück/Vor im Browser wechselt auch die Sprache
  useEffect(() => {
    const onPop = () => setLangState(langFromPath());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Titel und Meta-Angaben (SEO, Social-Vorschau) an die Sprache anpassen
  useEffect(() => {
    document.documentElement.lang = lang;
    const m = meta[lang];
    document.title = m.title;
    const set = (selector: string, attr: string, value: string) => {
      document.querySelector(selector)?.setAttribute(attr, value);
    };
    set('meta[name="description"]', "content", m.description);
    set('meta[property="og:title"]', "content", m.title);
    set('meta[property="og:description"]', "content", m.description);
    set('meta[property="og:url"]', "content", m.canonical);
    set('meta[property="og:locale"]', "content", lang === "en" ? "en_US" : "de_AT");
    set('meta[name="twitter:title"]', "content", m.title);
    set('meta[name="twitter:description"]', "content", m.twitterDescription);
    set('link[rel="canonical"]', "href", m.canonical);
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    if (typeof window === "undefined") return;
    const path = pathFor(l);
    if (window.location.pathname !== path) {
      window.history.pushState({}, "", path + window.location.hash);
    }
  }, []);

  const value = useMemo(() => ({ lang, setLang, t: dict[lang] }), [lang, setLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}
