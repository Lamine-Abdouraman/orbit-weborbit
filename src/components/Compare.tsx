import { useLang } from "../context/Language";
import { Kicker, Reveal } from "./Reveal";
import { cn } from "../utils/cn";

export function Compare() {
  const { t } = useLang();

  return (
    <section className="relative bg-void py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <Kicker>{t.compare.kicker}</Kicker>
          <h2 className="max-w-3xl font-serif text-4xl italic leading-tight text-white md:text-6xl">
            {t.compare.title}
          </h2>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-12 overflow-x-auto rounded-3xl border border-white/8">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/8">
                  <th className="px-6 py-5 text-[11px] font-medium uppercase tracking-[0.22em] text-white/35">
                    &nbsp;
                  </th>
                  {t.compare.headers.map((h, i) => (
                    <th
                      key={h}
                      className={cn(
                        "px-6 py-5 text-[12px] font-medium uppercase tracking-[0.2em]",
                        i === 2 ? "text-gold-bright" : "text-white/50"
                      )}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.compare.rows.map((row) => (
                  <tr key={row.label} className="border-b border-white/6 last:border-0">
                    <td className="px-6 py-4 text-sm text-white/45">{row.label}</td>
                    <td className="px-6 py-4 text-sm text-white/50">{row.a}</td>
                    <td className="px-6 py-4 text-sm text-white/50">{row.b}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gold-bright">{row.c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 max-w-3xl text-sm text-white/35">{t.compare.footnote}</p>
        </Reveal>
      </div>
    </section>
  );
}
