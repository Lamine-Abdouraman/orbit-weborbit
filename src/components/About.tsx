import { useLang } from "../context/Language";
import { Kicker, Reveal } from "./Reveal";

export function About() {
  const { t } = useLang();

  return (
    <section className="relative overflow-hidden bg-black py-24 md:py-32">
      <div className="pointer-events-none absolute right-[-12%] top-1/2 hidden h-[480px] w-[480px] -translate-y-1/2 opacity-40 lg:block">
        <div className="absolute inset-[38%] rounded-full bg-black ring-1 ring-gold/70 animate-photon" />
        <svg viewBox="0 0 400 400" className="h-full w-full animate-orbit text-white/25" aria-hidden>
          <defs>
            <path
              id="orbit-path"
              d="M 200 200 m -155 0 a 155 155 0 1 1 310 0 a 155 155 0 1 1 -310 0"
            />
          </defs>
          <text fill="currentColor" fontSize="11" letterSpacing="5" fontFamily="Outfit, sans-serif">
            <textPath href="#orbit-path">
              WEBORBIT · ORBIT · WIEN · WEBENTWICKLUNG · HOSTING · DESIGN ·
            </textPath>
          </text>
        </svg>
        <div className="absolute inset-0 animate-orbit-fast">
          <span className="absolute left-1/2 top-[8%] h-2 w-2 -translate-x-1/2 rounded-full bg-gold-bright shadow-[0_0_12px_#ffd978]" />
        </div>
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-16 px-5 md:grid-cols-12 md:px-8">
        <div className="md:col-span-7">
          <Reveal>
            <Kicker>{t.about.kicker}</Kicker>
            <h2 className="font-serif text-4xl italic leading-tight text-white md:text-6xl">
              {t.about.title}
            </h2>
            <div className="mt-8 space-y-4 max-w-xl text-base leading-relaxed text-white/60">
              <p>{t.about.p2}</p>
              <p className="text-white/80">{t.about.p3}</p>
            </div>
          </Reveal>
        </div>
        <div className="flex flex-col justify-end md:col-span-5">
          <ul className="space-y-8">
            {t.about.facts.map((f, i) => (
              <Reveal key={f.n} delay={i * 90}>
                <li>
                  <p className="font-serif text-5xl italic text-gold-bright">{f.n}</p>
                  <p className="mt-1 text-sm uppercase tracking-[0.22em] text-white/40">{f.l}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
