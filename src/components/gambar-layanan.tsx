import type { ComponentType } from "react";
import { ArrowRight } from "lucide-react";

import type { IdLayanan } from "@/config/situs";
import { cn } from "@/lib/utils";

/* Contoh kecil hasil tiap layanan, dipakai di kartu harga. */
const kertas = "rounded-lg bg-white text-foreground shadow-[0_8px_20px_-8px_rgb(110_15_45/.35)]";

function Biasa() {
  return (
    <div className="flex items-center">
      <p className="-rotate-6 rounded-lg bg-[#fff3c4] px-4 py-2.5 font-tangan text-[1.35rem] leading-7 font-semibold whitespace-nowrap text-[#8f2443]">
        rapat senin
        <br />
        bawa laporan!
      </p>
      <p className={cn(kertas, "mt-6 -ml-1 rotate-2 px-4 py-2.5 text-[15px] leading-6")}>
        <b className="font-extrabold">Rapat Senin</b>
        <br />
        Bawa laporan.
      </p>
    </div>
  );
}

function Kilat() {
  return (
    <div className="flex items-center gap-2.5">
      {[
        ["Hari ini", "difoto"],
        ["Besok", "jadi"],
      ].map(([hari, apa], i) => (
        <div key={hari} className="contents">
          {i > 0 && <ArrowRight className="size-5 shrink-0" strokeWidth={2.5} />}
          <p className={cn("rounded-xl px-4 py-3 leading-tight", i ? "bg-white text-foreground" : "bg-white/15")}>
            <b className="block text-lg font-extrabold tracking-[-0.02em] whitespace-nowrap">{hari}</b>
            {apa}
          </p>
        </div>
      ))}
    </div>
  );
}

function Rapi() {
  const acak = ["ml-3 w-9", "w-14", "ml-5 w-10", "ml-1 w-12", "ml-6 w-8"];
  return (
    <div className="flex items-center gap-3">
      {[false, true].map((rapi) => (
        <div key={String(rapi)} className="contents">
          {rapi && <ArrowRight className="size-5 shrink-0" strokeWidth={2.5} />}
          <div className={cn(kertas, "flex h-26 w-22 flex-col justify-center gap-2 px-3")}>
            {acak.map((a, i) => (
              <span key={i} className={cn("h-1.5 rounded-full", rapi && !i ? "mx-auto w-10 bg-primary" : cn("bg-[#e3cdca]", rapi ? (i === 4 ? "w-2/3" : "w-full") : a))} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function Tabel() {
  const isi = [
    ["Barang", "Harga"],
    ["Spidol", "45.000"],
    ["Fotokopi", "60.000"],
  ];
  return (
    <div className={cn(kertas, "grid w-52 grid-cols-2 overflow-hidden text-sm tabular-nums")}>
      {isi.flatMap(([a, b], i) => [
        <span key={a} className={cn("border-r border-b px-3 py-1.5", !i && "bg-pink-tua font-bold text-white")}>
          {a}
        </span>,
        <span key={b} className={cn("border-b px-3 py-1.5 text-right", !i && "bg-pink-tua font-bold text-white")}>
          {b}
        </span>,
      ])}
    </div>
  );
}

function Surat() {
  return (
    <div className={cn(kertas, "w-52 px-4 py-3")}>
      <div className="flex items-center gap-3">
        <span className="size-9 shrink-0 rounded-full bg-primary" />
        <p className="text-sm leading-tight">
          <b className="block font-extrabold">Nama kamu</b>
          Riwayat hidup
        </p>
      </div>
      <span className="mt-3 block h-1.5 rounded-full bg-[#ecdedb]" />
      <span className="mt-1.5 block h-1.5 w-3/4 rounded-full bg-[#ecdedb]" />
    </div>
  );
}

export const gambar: Record<IdLayanan, ComponentType> = { biasa: Biasa, kilat: Kilat, rapi: Rapi, tabel: Tabel, surat: Surat };
