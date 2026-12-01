import { useLang } from "../context/Language";
import { Kicker, Reveal } from "./Reveal";

export function Offer() {
  const { t } = useLang();

  return (
    <section id="angebot" className="relative overflow-hidden bg-void py-24 md:py-32">
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-gold/8 blur-[90px]" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-nebula/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <Kicker>{t.offer.kicker}</Kicker>
          <h2 className="max-w-3xl font-serif text-4xl italic leading-tight text-white md:text-6xl">
            {t.offer.title}
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/60 md:text-lg">
            {t.offer.p}
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <Reveal delay={80}>
            <article className="bento-card relative overflow-hidden rounded-3xl p-8 md:p-12">
              <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full border border-gold/20" />
              <div className="absolute -right-2 top-4 h-24 w-24 rounded-full border border-gold/10" />
              <p className="text-[11px] uppercase tracking-[0.28em] text-gold/80">
                {t.offer.zeroLabel}
              </p>
              <p className="mt-4 font-serif text-[clamp(4.5rem,12vw,8rem)] leading-none text-white">
                {t.offer.zero}
              </p>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/55">
                {t.offer.zeroHint}
              </p>
            </article>
          </Reveal>
          <Reveal delay={160}>
            <article className="bento-card relative overflow-hidden rounded-3xl p-8 md:p-12">
              <div className="absolute right-8 top-8 h-16 w-16 animate-orbit rounded-full border border-dashed border-nebula/40" />
              <p className="text-[11px] uppercase tracking-[0.28em] text-nebula">
                {t.offer.monthlyLabel}
              </p>
              <p className="mt-4 font-serif text-[clamp(4.5rem,12vw,8rem)] leading-none text-gold-bright">
                {t.offer.monthly}
              </p>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/55">
                {t.offer.monthlyHint}
              </p>
            </article>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <p className="mt-8 text-sm text-white/40">{t.offer.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
