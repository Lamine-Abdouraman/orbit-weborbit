import { useLang } from "../context/Language";
import heroImg from "../../public/images/hero-blackhole.jpg?inline";

export function Cinematic() {
  const { t } = useLang();

  return (
    <section className="relative h-[72vh] min-h-[420px] overflow-hidden bg-black">
      <img
        src={heroImg}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/50" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent" />
      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-end px-5 pb-14 md:px-8 md:pb-20">
        <blockquote className="max-w-4xl">
          <p className="font-serif text-[clamp(2rem,6vw,5.5rem)] italic leading-[0.95] text-white">
            {t.footer.tag}
          </p>
        </blockquote>
      </div>
    </section>
  );
}
