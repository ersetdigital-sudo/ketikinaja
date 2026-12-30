import type { ComponentType } from "react";
import { Zap } from "lucide-react";

import type { IdLayanan } from "@/config/situs";
import { cn } from "@/lib/utils";

/* Gambar kecil di tiap kartu. Geraknya jalan saat kartunya terlihat atau disentuh kursor. */
const halus = "transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)]";

function Biasa() {
  return (
    <div className="absolute right-5 bottom-6 h-24 w-32 lg:right-10 lg:bottom-10 lg:h-60 lg:w-80">
      <div className={cn(halus, "absolute top-0 left-1 w-26 -rotate-6 rounded-xl bg-white px-3 py-2 font-tangan text-[15px] leading-6 font-semibold text-[#8f2443] shadow-kartu lg:w-56 lg:rounded-3xl lg:px-6 lg:py-5 lg:text-3xl lg:leading-10", "group-data-[lihat=true]/kartu:-translate-x-2 group-data-[lihat=true]/kartu:-rotate-[10deg] lg:group-hover/kartu:-translate-x-6")}>
        rapat senin
        <br />
        bawa laporan!
      </div>
      <div className={cn(halus, "absolute right-0 bottom-0 w-28 rounded-xl bg-white px-3 py-2 text-[12px] leading-5 shadow-jendela lg:w-56 lg:rounded-3xl lg:px-6 lg:py-5 lg:text-xl lg:leading-8", "translate-y-6 opacity-0 delay-150 group-data-[lihat=true]/kartu:translate-y-0 group-data-[lihat=true]/kartu:opacity-100 lg:group-hover/kartu:translate-x-3")}>
        <b className="font-extrabold tracking-tight">Rapat Senin</b>
        <br />
        Bawa laporan.
      </div>
    </div>
  );
}

function Kilat() {
  return <Zap strokeWidth={1.1} className={cn(halus, "absolute -right-6 -bottom-8 size-44 rotate-6 fill-white/15 text-white/50 lg:-right-10 lg:bottom-12 lg:size-64", "group-data-[lihat=true]/kartu:rotate-0 lg:group-hover/kartu:scale-110 lg:group-hover/kartu:-rotate-6")} />;
}

function Rapi() {
  const garis = ["ml-6 w-20", "ml-1 w-28", "ml-9 w-16", "ml-3 w-24", "ml-12 w-14"];
  return (
    <div className="absolute right-6 bottom-7 flex w-28 flex-col gap-2.5 lg:right-0 lg:bottom-auto lg:left-8 lg:top-[9.5rem] lg:w-auto lg:gap-3 lg:pr-8">
      {garis.map((g, i) => (
        <span key={i} style={{ transitionDelay: `${i * 70}ms` }} className={cn(halus, "h-2.5 rounded-full lg:h-3", i === 0 ? "bg-primary" : "bg-[#f3dcd9]", g, i === 0 ? "group-data-[lihat=true]/kartu:ml-0 group-data-[lihat=true]/kartu:w-1/2" : i === 4 ? "group-data-[lihat=true]/kartu:ml-0 group-data-[lihat=true]/kartu:w-2/3" : "group-data-[lihat=true]/kartu:ml-0 group-data-[lihat=true]/kartu:w-full")} />
      ))}
    </div>
  );
}

function Tabel() {
  const warna = ["bg-primary", "bg-primary", "bg-primary", "bg-primary", "bg-krem", "bg-pink-muda", "bg-krem", "bg-krem", "bg-krem", "bg-krem", "bg-pink-muda", "bg-krem"];
  return (
    <div className="absolute right-6 bottom-7 grid w-30 grid-cols-4 gap-1.5 lg:right-8 lg:bottom-auto lg:left-8 lg:top-[9.5rem] lg:w-auto lg:gap-2">
      {warna.map((w, i) => (
        <span key={i} style={{ transitionDelay: `${i * 45}ms` }} className={cn(halus, "h-6 scale-50 rounded-md opacity-0 lg:h-9 lg:rounded-xl", w, "group-data-[lihat=true]/kartu:scale-100 group-data-[lihat=true]/kartu:opacity-100")} />
      ))}
    </div>
  );
}

function Surat() {
  return (
    <div className={cn(halus, "absolute right-5 -bottom-3 w-32 translate-y-6 rounded-t-2xl bg-white p-3 shadow-jendela lg:right-8 lg:bottom-auto lg:top-[9.5rem] lg:w-[calc(100%-4rem)] lg:rounded-3xl lg:p-5", "group-data-[lihat=true]/kartu:translate-y-0 lg:group-hover/kartu:-translate-y-1.5")}>
      <div className="flex items-center gap-2.5 lg:gap-4">
        <span className="size-9 rounded-full bg-gradient-to-b from-krem to-primary lg:size-12" />
        <span className="flex flex-1 flex-col gap-1.5">
          <span className="h-2 w-4/5 rounded-full bg-tinta lg:h-2.5" />
          <span className="h-1.5 w-1/2 rounded-full bg-primary lg:h-2" />
        </span>
      </div>
      <div className="mt-3 flex flex-col gap-1.5 lg:mt-4 lg:gap-2">
        <span className="h-1.5 rounded-full bg-[#f3dcd9]" />
        <span className="h-1.5 w-4/5 rounded-full bg-[#f3dcd9]" />
      </div>
    </div>
  );
}

export const gambar: Record<IdLayanan, ComponentType> = { biasa: Biasa, kilat: Kilat, rapi: Rapi, tabel: Tabel, surat: Surat };
