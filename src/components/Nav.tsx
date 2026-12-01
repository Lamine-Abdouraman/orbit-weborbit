import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { useLang } from "../context/Language";
import { cn } from "../utils/cn";

const links = [
  { href: "#angebot", key: "offer" as const },
  { href: "#leistung", key: "work" as const },
  { href: "#ablauf", key: "process" as const },
  { href: "#preis", key: "price" as const },
  { href: "#faq", key: "faq" as const },
];

export function Nav() {
  const { t, lang, setLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled || open ? "nav-blur border-b border-white/5" : "bg-transparent"
      )}
    >
      <div
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-gold via-plasma to-nebula"
        style={{ transform: `scaleX(${progress})` }}
      />
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <Logo />
        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-[12px] uppercase tracking-[0.22em] text-white/55 transition-colors hover:text-gold-bright"
              >
                {t.nav[l.key]}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setLang(lang === "de" ? "en" : "de")}
            className="rounded-full border border-white/15 px-3 py-1 text-[11px] tracking-[0.2em] text-white/70 transition hover:border-gold/50 hover:text-gold-bright"
            aria-label="Toggle language"
          >
            {t.langLabel}
          </button>
          <a
            href="#kontakt"
            className="btn-gold hidden rounded-full px-4 py-2 text-[12px] font-medium tracking-[0.16em] uppercase md:inline-flex"
          >
            {t.nav.contact}
          </a>
          <button
            type="button"
            className="relative h-10 w-10 lg:hidden"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={cn(
                "absolute left-2 right-2 h-px bg-white transition-all",
                open ? "top-5 rotate-45" : "top-3.5"
              )}
            />
            <span
              className={cn(
                "absolute left-2 right-2 top-5 h-px bg-white transition-all",
                open && "opacity-0"
              )}
            />
            <span
              className={cn(
                "absolute left-2 right-2 h-px bg-white transition-all",
                open ? "top-5 -rotate-45" : "top-[26px]"
              )}
            />
          </button>
        </div>
      </nav>
      <div
        className={cn(
          "lg:hidden overflow-hidden transition-[max-height] duration-500",
          open ? "max-h-[80vh]" : "max-h-0"
        )}
      >
        <ul className="flex flex-col gap-1 px-6 pb-8 pt-2">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-3 font-serif text-3xl italic text-white/90"
              >
                {t.nav[l.key]}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#kontakt"
              onClick={() => setOpen(false)}
              className="btn-gold mt-4 inline-flex rounded-full px-6 py-3 text-sm tracking-[0.16em] uppercase"
            >
              {t.nav.contact}
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
