import { useState } from "react";
import { useLang } from "../context/Language";
import { Kicker, Reveal } from "./Reveal";
import { cn } from "../utils/cn";

export function FAQ() {
  const { t } = useLang();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-black py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <Kicker>{t.faq.kicker}</Kicker>
              <h2 className="font-serif text-4xl italic leading-tight text-white md:text-5xl">
                {t.faq.title}
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-8">
            {t.faq.items.map((item, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={item.q} delay={i * 40}>
                  <div className="border-b border-white/8">
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-6 py-6 text-left"
                      aria-expanded={isOpen}
                      onClick={() => setOpen(isOpen ? null : i)}
                    >
                      <span className="text-base font-medium text-white md:text-lg">
                        {item.q}
                      </span>
                      <span
                        className={cn(
                          "relative h-8 w-8 shrink-0 rounded-full border border-white/15 text-white/70 transition-colors",
                          isOpen && "border-gold/50 text-gold"
                        )}
                      >
                        <span className="absolute left-2 right-2 top-1/2 h-px bg-current" />
                        <span
                          className={cn(
                            "absolute left-1/2 top-2 bottom-2 w-px bg-current transition-transform",
                            isOpen && "scale-y-0"
                          )}
                        />
                      </span>
                    </button>
                    <div className={cn("faq-grid", isOpen && "open")}>
                      <div className="overflow-hidden">
                        <p className="pb-6 pr-12 text-sm leading-relaxed text-white/55">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
