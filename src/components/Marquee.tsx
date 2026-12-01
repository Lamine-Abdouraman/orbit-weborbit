import { useLang } from "../context/Language";

export function Marquee() {
  const { t } = useLang();
  const text = `${t.marquee}${t.marquee}`;

  return (
    <div className="relative overflow-hidden border-y border-white/8 bg-black py-4">
      <div className="hairline absolute inset-x-0 top-0 h-px" />
      <div className="flex animate-marquee">
        <p className="whitespace-nowrap px-4 text-[12px] uppercase tracking-[0.38em] text-white/40">
          {text}
        </p>
        <p
          className="whitespace-nowrap px-4 text-[12px] uppercase tracking-[0.38em] text-white/40"
          aria-hidden
        >
          {text}
        </p>
      </div>
    </div>
  );
}
