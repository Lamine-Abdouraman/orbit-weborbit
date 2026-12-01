import { useState } from "react";
import { Logo } from "./Logo";
import { useLang } from "../context/Language";

export function Footer() {
  const { t } = useLang();
  const [modal, setModal] = useState<"imprint" | "privacy" | null>(null);
  const content = modal === "imprint" ? t.imprint : modal === "privacy" ? t.privacy : null;

  return (
    <footer className="relative border-t border-white/8 bg-black">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-14 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm font-serif text-2xl italic text-white/70">
            {t.footer.tag}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-6 text-[12px] uppercase tracking-[0.2em] text-white/40">
          <span>{t.footer.rights}</span>
          <button type="button" className="hover:text-gold-bright" onClick={() => setModal("imprint")}>
            {t.footer.imprint}
          </button>
          <button type="button" className="hover:text-gold-bright" onClick={() => setModal("privacy")}>
            {t.footer.privacy}
          </button>
        </div>
      </div>

      {content && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-5 backdrop-blur-sm"
          onClick={() => setModal(null)}
        >
          <div
            className="max-w-lg rounded-2xl border border-white/10 bg-ink p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-serif text-3xl italic text-white">{content.title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-white/60">{content.body}</p>
            <button
              type="button"
              className="btn-ghost mt-8 rounded-full px-5 py-2 text-[11px] uppercase tracking-[0.2em]"
              onClick={() => setModal(null)}
            >
              ×
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}
