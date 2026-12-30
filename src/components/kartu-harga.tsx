"use client";

import { ArrowRight } from "lucide-react";

import type { IdLayanan } from "@/config/situs";
import { cariLayanan, rupiah } from "@/lib/pesan";
import { cn } from "@/lib/utils";

import { gambar } from "./gambar-layanan";
import { usePilihan } from "./pilihan";

const latar: Record<IdLayanan, string> = {
  biasa: "bg-krem",
  kilat: "bg-pink-tua text-white",
  rapi: "bg-pink-muda",
  tabel: "bg-pink-muda",
  surat: "bg-krem",
};

export function KartuHarga({ id }: { id: IdLayanan }) {
  const l = cariLayanan(id);
  const Gambar = gambar[id];
  const { setPilih } = usePilihan();
  const lebar = !l.harga;
  const redup = id === "kilat" ? "text-white/90" : "text-foreground/75";

  return (
    <article
      className={cn(
        "group/kartu relative flex flex-col gap-5 rounded-[2rem] p-6 transition-transform duration-300 hover:-translate-y-1 has-[a:focus-visible]:ring-[3px] has-[a:focus-visible]:ring-ring/60 lg:p-7",
        lebar ? "lg:col-span-3 lg:flex-row-reverse lg:items-center lg:justify-between" : "lg:col-span-2",
        latar[id],
      )}
    >
      <div aria-hidden="true" className={cn("flex h-32 items-center", lebar && "lg:shrink-0")}>
        <Gambar />
      </div>
      <div className="flex flex-1 flex-col">
        <h3 className="text-[22px] leading-tight font-extrabold tracking-[-0.03em]">{l.nama}</h3>
        <p className={cn("mt-1 leading-snug", redup)}>{l.ket}</p>
        <div className="mt-auto flex items-end justify-between gap-4 pt-5">
          <p>
            <span className={cn("block leading-none font-extrabold tracking-[-0.045em]", l.harga ? "text-[2.6rem]" : "text-[1.9rem]")}>{l.harga ? rupiah(l.harga) : "Tanya dulu"}</span>
            <span className={cn("mt-1.5 block", redup)}>{l.harga ? `per ${l.satuan}${l.waktu && `, jadi ${l.waktu}`}` : "harganya tergantung isi"}</span>
          </p>
          <a
            href="#hitung"
            aria-label={`Pilih ${l.nama}`}
            onClick={() => setPilih(id)}
            className={cn(
              "flex h-11 shrink-0 items-center gap-1.5 rounded-full px-4 font-semibold outline-none after:absolute after:inset-0 after:rounded-[2rem]",
              id === "kilat" ? "bg-white text-foreground" : "bg-foreground text-background",
            )}
          >
            Pilih <ArrowRight className="size-4 transition-transform duration-300 group-hover/kartu:translate-x-0.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
