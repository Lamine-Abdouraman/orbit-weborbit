import { useLang } from "../context/Language";
import { Kicker, Reveal } from "./Reveal";

export function Pricing() {
  const { t } = useLang();

  return (
    <section id="preis" className="relative overflow-hidden bg-void py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-10 h-64 w-[70%] -translate-x-1/2 rounded-full bg-gold/8 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <Kicker>{t.price.kicker}</Kicker>
          <h2 className="font-serif text-4xl italic leading-tight text-white md:text-6xl">
            {t.price.title}
          </h2>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-14 overflow-hidden rounded-[2rem] border border-gold/25 bg-gradient-to-b from-white/5 to-transparent">
            <div className="grid md:grid-cols-[1.1fr_1fr]">
              <div className="relative p-8 md:p-14">
                <p className="text-[11px] uppercase tracking-[0.28em] text-gold/80">ORBIT</p>
                <p className="mt-4 font-serif text-[clamp(4.5rem,14vw,9rem)] leading-none text-white">
                  {t.price.amount}
                </p>
                <p className="mt-3 text-sm text-white/45">{t.price.period}</p>
                <a
                  href="#kontakt"
                  className="btn-gold mt-10 inline-flex rounded-full px-8 py-4 text-[12px] font-semibold uppercase tracking-[0.2em]"
                >
                  {t.price.cta}
                </a>
                <p className="mt-8 max-w-md text-xs leading-relaxed text-white/35">
                  {t.price.fine}
                </p>
              </div>
              <ul className="border-t border-white/8 p-8 md:border-l md:border-t-0 md:p-14">
                {t.price.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 border-b border-white/6 py-3.5 text-sm text-white/70 last:border-0"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
