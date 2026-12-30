"use client";

import { useRef, type PointerEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { useInView } from "motion/react";

import type { IdLayanan } from "@/config/situs";
import { cariLayanan, rupiah } from "@/lib/pesan";
import { cn } from "@/lib/utils";

import { usePilihan } from "./pilihan";
import { gambar } from "./gambar-layanan";

export function KartuHarga({ id }: { id: IdLayanan }) {
  const l = cariLayanan(id);
  const Gambar = gambar[id];
  const { setPilih } = usePilihan();
  const ref = useRef<HTMLAnchorElement>(null);
  const lihat = useInView(ref, { once: true, amount: 0.6 });
  const kilat = id === "kilat";
  const besar = id === "biasa";

  const ikuti = (e: PointerEvent<HTMLAnchorElement>) => {
    const k = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - k.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - k.top}px`);
  };

  return (
    <a
      ref={ref}
      href="#hitung"
      data-lihat={lihat}
      onClick={() => setPilih(id)}
      onPointerMove={ikuti}
      className={cn(
        "group/kartu sorot muncul relative flex min-h-[14rem] flex-col justify-between overflow-hidden rounded-[2rem] p-6 shadow-kartu transition-transform duration-500 outline-none hover:-translate-y-1 focus-visible:ring-[3px] focus-visible:ring-ring/60 lg:col-span-2 lg:min-h-[26.5rem] lg:rounded-[2.75rem] lg:p-8",
        besar && "bg-krem sm:col-span-2 lg:col-span-4",
        kilat && "sinar terang bg-primary text-white",
        !besar && !kilat && "bg-white",
      )}
    >
      <div className="relative z-10 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-[22px] font-extrabold tracking-[-0.03em] lg:text-[26px]">{l.nama}</h3>
          <p className={cn("mt-1 max-w-[17ch] text-[15px] leading-snug lg:max-w-[24ch] lg:text-base", kilat ? "font-bold text-tinta" : "text-muted-foreground")}>{l.ket}</p>
        </div>
        <span
          className={cn(
            "flex h-11 shrink-0 items-center gap-1.5 rounded-full pr-3 pl-4 text-[15px] font-semibold transition-colors duration-300",
            kilat ? "bg-krem text-tinta" : "bg-foreground text-background group-hover/kartu:bg-primary",
          )}
        >
          Pilih
          <ArrowUpRight className="size-5 transition-transform duration-300 group-hover/kartu:translate-x-0.5 group-hover/kartu:-translate-y-0.5" />
        </span>
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Gambar />
      </div>

      <div className="relative z-10">
        <p className={cn("font-extrabold tracking-[-0.05em]", l.harga ? "text-[2.5rem] leading-none lg:text-[3.6rem]" : "text-[1.9rem] leading-none lg:text-[2.5rem]", besar && "lg:text-[5.75rem]")}>
          {l.harga ? rupiah(l.harga) : "Tanya dulu"}
        </p>
        <p className={cn("mt-2 text-[15px] lg:text-base", kilat ? "font-bold text-tinta" : "text-muted-foreground")}>
          {l.harga ? (
            <>
              per {l.satuan}
              {l.waktu && (
                <>
                  , <strong className={cn("font-bold", !kilat && "text-foreground")}>jadi {l.waktu}</strong>
                </>
              )}
            </>
          ) : (
            "harganya di chat"
          )}
        </p>
      </div>
    </a>
  );
}
