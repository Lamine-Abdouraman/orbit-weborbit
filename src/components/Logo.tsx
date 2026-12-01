import { cn } from "../utils/cn";

export function Logo({
  className,
  markClassName,
}: {
  className?: string;
  markClassName?: string;
}) {
  return (
    <a href="#top" className={cn("group inline-flex items-center gap-2.5", className)}>
      <span className={cn("relative block h-8 w-8", markClassName)} aria-hidden>
        <span className="absolute inset-[7px] rounded-full bg-black ring-1 ring-gold-bright/90 animate-photon" />
        <span className="absolute inset-0 animate-orbit-fast">
          <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-gold-bright shadow-[0_0_8px_#ffd978]" />
        </span>
        <span className="absolute inset-[2px] animate-orbit-rev rounded-full border border-nebula/30" />
      </span>
      <span className="text-[13px] font-medium tracking-[0.34em] text-white/90 group-hover:text-gold-bright transition-colors">
        ORBIT
      </span>
    </a>
  );
}
