import { useLang } from "../context/Language";
import { Kicker, Reveal } from "./Reveal";
import type { CSSProperties, MouseEvent } from "react";

const icons = [
  // design
  <svg key="d" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
    <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
  </svg>,
  // mobile
  <svg key="m" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.4">
    <rect x="7" y="3" width="10" height="18" rx="2" />
    <path d="M11 18h2" />
  </svg>,
  // hosting
  <svg key="h" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.4">
    <ellipse cx="12" cy="6" rx="8" ry="3" />
    <path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
  </svg>,
  // changes
  <svg key="c" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M4 12a8 8 0 0 1 13.5-5.8M20 4v6h-6" />
    <path d="M20 12a8 8 0 0 1-13.5 5.8M4 20v-6h6" />
  </svg>,
  // seo
  <svg key="s" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.4">
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.5-3.5" />
  </svg>,
  // legal
  <svg key="l" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M7 4h10v4H7zM6 8h12v12H6z" />
    <path d="M9 12h6M9 16h4" />
  </svg>,
  // performance
  <svg key="p" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M4 19h16" />
    <path d="M6 19V9l4 3 4-7 4 8v6" />
  </svg>,
  // human
  <svg key="u" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.4">
    <circle cx="12" cy="8" r="3.2" />
    <path d="M5 19c1.2-3.4 3.6-5 7-5s5.8 1.6 7 5" />
  </svg>,
];

function onCardMove(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export function Included() {
  const { t } = useLang();

  return (
    <section id="leistung" className="relative bg-void py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <Kicker>{t.included.kicker}</Kicker>
          <h2 className="max-w-3xl font-serif text-4xl italic leading-tight text-white md:text-6xl">
            {t.included.title}
          </h2>
          <p className="mt-6 max-w-2xl text-base text-white/55">{t.included.sub}</p>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.included.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 50}>
              <article
                onMouseMove={onCardMove}
                className="bento-card h-full rounded-2xl p-6"
                style={{ "--mx": "50%", "--my": "0%" } as CSSProperties}
              >
                <div className="mb-5 text-gold">{icons[i]}</div>
                <h3 className="text-base font-medium text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/50">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
