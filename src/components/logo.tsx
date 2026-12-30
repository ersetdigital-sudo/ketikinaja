import { situs } from "@/config/situs";
import { cn } from "@/lib/utils";

/** Huruf K: tiangnya kursor ketik, di dalam tuts keyboard. */
export function TandaK({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn("size-10", className)}>
      <rect width="64" height="64" rx="20" className="fill-primary" />
      <g fill="none" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21.5 15.5v33" className="stroke-krem" />
        <path d="M45 19.5L31.5 32 45 44.5" stroke="#fff" />
      </g>
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 text-[21px] font-extrabold tracking-[-0.04em] whitespace-nowrap", className)}>
      <TandaK className="size-9" />
      {situs.nama}
    </span>
  );
}
