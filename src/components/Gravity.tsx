import { useLang } from "../context/Language";
import { Kicker, Reveal } from "./Reveal";
import diskImg from "../../public/images/disk-detail.jpg?inline";

export function Gravity() {
  const { t } = useLang();

  return (
    <section className="relative overflow-hidden bg-black py-24 md:py-32">
      <img
        src={diskImg}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/70" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 md:grid-cols-12 md:px-8">
        <div className="md:col-span-7">
          <Reveal>
            <Kicker>{t.gravity.kicker}</Kicker>
            <h2 className="font-serif text-4xl italic leading-tight text-white md:text-6xl">
              {t.gravity.title}
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/65">
              {t.gravity.p1}
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/55">
              {t.gravity.p2}
            </p>
          </Reveal>
        </div>
        <div className="md:col-span-5">
          <ul className="space-y-6">
            {t.gravity.quotes.map((q, i) => (
              <Reveal key={q.n} delay={i * 100}>
                <li className="border-l border-gold/40 pl-6">
                  <p className="font-serif text-4xl italic text-gold-bright md:text-5xl">
                    {q.n}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">{q.l}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
