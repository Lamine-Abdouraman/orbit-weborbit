import { useLang } from "../context/Language";
import { BlackHoleCanvas } from "./BlackHoleCanvas";
import heroImg from "../../public/images/hero-blackhole.jpg?inline";

export function Hero() {
  const { t } = useLang();

  return (
    <section
      id="top"
      className="relative min-h-[100svh] overflow-hidden bg-black"
    >
      <img
        src={heroImg}
        alt=""
        className="absolute inset-0 hidden h-full w-full object-cover object-center motion-reduce:block"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-[40%] h-[min(55vw,480px)] w-[min(110vw,1100px)] -translate-x-1/2 -translate-y-1/2 rounded-[50%] opacity-80 motion-reduce:hidden"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,210,90,0.16) 0%, rgba(255,140,40,0.07) 18%, rgba(50,90,220,0.08) 42%, transparent 68%)",
        }}
        aria-hidden
      />
      <div className="absolute inset-0 motion-reduce:hidden">
        <BlackHoleCanvas />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/20" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-black via-black/80 to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-16 pt-28 md:px-8 md:pb-20">
        <div className="max-w-4xl">
          <div
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-gold/25 bg-black/40 px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-gold-bright/90 backdrop-blur-sm"
            style={{ animation: "rise-in 1s ease both" }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-gold opacity-60" />
              <span className="relative h-2 w-2 rounded-full bg-gold" />
            </span>
            {t.hero.badge}
          </div>

          <h1
            className="font-serif leading-[0.92] text-white"
            style={{ animation: "rise-in 1.1s ease 0.1s both" }}
          >
            <span className="block text-[clamp(2.6rem,8vw,7.2rem)] italic font-normal">
              {t.hero.s1}
            </span>
            <span className="gold-shimmer mt-1 block text-[clamp(2.4rem,7.4vw,6.6rem)] italic font-medium">
              {t.hero.s2}
            </span>
          </h1>

          <p
            className="mt-8 max-w-xl text-[15px] leading-relaxed text-white/65 md:text-base"
            style={{ animation: "rise-in 1.1s ease 0.22s both" }}
          >
            {t.hero.sub}
          </p>

          <div
            className="mt-10 flex flex-wrap items-center gap-4"
            style={{ animation: "rise-in 1.1s ease 0.32s both" }}
          >
            <a
              href="#kontakt"
              className="btn-gold rounded-full px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.2em]"
            >
              {t.hero.cta}
            </a>
            <a
              href="#angebot"
              className="btn-ghost rounded-full px-7 py-3.5 text-[12px] uppercase tracking-[0.2em]"
            >
              {t.hero.cta2}
            </a>
          </div>
        </div>

        <a
          href="#angebot"
          className="absolute bottom-6 right-6 hidden items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-white/40 md:flex"
        >
          {t.hero.scroll}
          <span className="relative h-10 w-px overflow-hidden bg-white/15">
            <span className="absolute inset-x-0 h-4 animate-[float-y_1.8s_ease-in-out_infinite] bg-gold" />
          </span>
        </a>
      </div>
    </section>
  );
}
