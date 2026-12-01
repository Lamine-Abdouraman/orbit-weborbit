import { useLang } from "../context/Language";
import { Kicker, Reveal } from "./Reveal";

export function Process() {
  const { t } = useLang();

  return (
    <section id="ablauf" className="relative overflow-hidden bg-black py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-[80%] -translate-x-1/2 hairline" />

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <Kicker>{t.process.kicker}</Kicker>
          <h2 className="max-w-3xl font-serif text-4xl italic leading-tight text-white md:text-6xl">
            {t.process.title}
          </h2>
        </Reveal>

        <ol className="relative mt-16 grid gap-6 md:grid-cols-4">
          <div className="pointer-events-none absolute left-[12%] right-[12%] top-7 hidden h-px bg-gradient-to-r from-gold/0 via-gold/40 to-nebula/0 md:block" />
          {t.process.steps.map((step, i) => (
            <Reveal key={step.n} delay={i * 90}>
              <li className="relative">
                <div className="mb-6 flex items-center gap-3">
                  <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-black font-serif text-lg italic text-gold-bright">
                    {step.n}
                    <span className="absolute inset-0 animate-orbit rounded-full border border-dashed border-gold/20" />
                  </span>
                </div>
                <h3 className="text-lg font-medium text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/50">{step.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
