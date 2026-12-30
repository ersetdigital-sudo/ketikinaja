"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { useInView } from "motion/react";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";

import { TombolUtama } from "./tombol-utama";

/* Baris tulis dan ketik harus sama banyak, supaya sejajar waktu digeser. */
type Isi = { nama: string; ket: string; judul: [string, string]; baris: [tulis: ReactNode, ketik: ReactNode][] };

const uang = (nama: string, jumlah: string) => (
  <span className="flex w-full justify-between tabular-nums">
    <span>{nama}</span>
    <span>{jumlah}</span>
  </span>
);

const contoh: Isi[] = [
  {
    nama: "Catatan kuliah",
    ket: "Coretan hilang, singkatan ditulis lengkap.",
    judul: ["fotosintesis", "Fotosintesis"],
    baris: [
      ["- tumbuhan bikin makanan", "Tumbuhan membuat makanannya sendiri."],
      ["- butuh cahaya, air, CO2", "Bahan: cahaya, air, karbon dioksida."],
      [<>- hasilnya <s className="mx-[1cqw]">gula</s> glukosa + O2</>, "Hasil: glukosa dan oksigen."],
      ["- tjd di kloroplas (daun)", "Tempat: kloroplas pada daun."],
    ],
  },
  {
    nama: "Kas kelas",
    ket: "Angkanya pindah ke tabel yang rapi.",
    judul: ["kas kelas nov", "Kas Kelas November"],
    baris: [
      ["iuran 30 org = 300rb", uang("Iuran 30 siswa", "300.000")],
      ["spidol 45rb", uang("Spidol", "-45.000")],
      [<>fotokopi <s className="mx-[1cqw]">50</s> 60rb</>, uang("Fotokopi", "-60.000")],
      ["sisa 195rb", <strong key="s" className="w-full">{uang("Sisa", "195.000")}</strong>],
    ],
  },
  {
    nama: "Surat izin",
    ket: "Isinya dari kamu, tampilannya jadi resmi.",
    judul: ["surat izin", "Surat Izin"],
    baris: [
      ["bu, besok ga masuk ya", "Dengan hormat,"],
      ["ada acara keluarga", "Besok saya izin tidak masuk karena"],
      ["di bandung", "ada acara keluarga di Bandung."],
      ["makasih bu", "Terima kasih, Bu."],
    ],
  },
];

const lapis = "absolute inset-0 px-[7cqw] pt-[6cqw]";
const garis = "flex h-[12.5cqw] items-center border-b whitespace-nowrap";

export function Contoh() {
  const ref = useRef<HTMLDivElement>(null);
  const lihat = useInView(ref, { once: true, amount: 0.6 });
  const [pilih, setPilih] = useState(0);
  const [x, setX] = useState(94);
  const [pegang, setPegang] = useState(false);
  const c = contoh[pilih];

  // sekali saja: garisnya bergeser ke kiri, supaya ketahuan bisa digeser
  useEffect(() => {
    if (!lihat) return;
    const t = setTimeout(() => setX((n) => (n === 94 ? 38 : n)), 400);
    return () => clearTimeout(t);
  }, [lihat]);

  const gerak = !pegang && "duration-1000 ease-in-out motion-safe:transition-[clip-path,left]";

  return (
    <section id="contoh" className="wadah jangkar pt-28 md:pt-40">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
        <div>
          <h2 className="judul">Geser, lihat bedanya</h2>
          <p className="mt-4 max-w-[36ch] text-lg leading-snug text-muted-foreground">Kiri yang kamu foto, kanan yang kamu terima.</p>
          <ToggleGroup type="single" value={String(pilih)} aria-label="Pilih contoh" className="mt-6 gap-2 lg:mt-8 lg:flex-col lg:gap-1" onValueChange={(v: string) => v && setPilih(Number(v))}>
            {contoh.map((k, i) => (
              <ToggleGroupItem
                key={k.nama}
                value={String(i)}
                className="lg:h-auto lg:w-full lg:flex-col lg:items-start lg:gap-0.5 lg:rounded-[1.25rem] lg:border-0 lg:bg-transparent lg:px-5 lg:py-3 lg:text-left lg:text-lg lg:font-bold lg:hover:bg-krem/60 lg:data-[state=on]:bg-krem lg:data-[state=on]:text-foreground lg:data-[state=on]:shadow-none"
              >
                {k.nama}
                <span className="hidden text-base font-normal text-muted-foreground lg:block">{k.ket}</span>
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <TombolUtama className="mt-8 max-lg:hidden">Kirim punyaku</TombolUtama>
        </div>

        <div>
          <div ref={ref} className="@container relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-white shadow-jendela select-none md:rounded-[2rem]">
            <div className={cn(lapis, "text-[4.1cqw]")}>
              <h3 className="flex h-[13cqw] items-center text-[7cqw] font-extrabold tracking-[-0.04em]">{c.judul[1]}</h3>
              {c.baris.map(([, ketik], i) => (
                <p key={i} className={garis}>
                  {ketik}
                </p>
              ))}
            </div>
            <div aria-hidden="true" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }} className={cn(lapis, gerak, "bg-krem font-tangan text-[6.4cqw] leading-none font-semibold text-[#8f2443]")}>
              <p className="flex h-[13cqw] items-center text-[8.4cqw] font-bold">{c.judul[0]}</p>
              {c.baris.map(([tulis], i) => (
                <p key={i} className={cn(garis, "border-[#f2c9c9] whitespace-pre")}>
                  {tulis}
                </p>
              ))}
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={x}
              aria-label="Geser antara tulisan tangan dan hasil ketikan"
              aria-valuetext={`${Math.round(x)}% tulisan tangan`}
              onChange={(e) => {
                setPegang(true);
                setX(e.target.valueAsNumber);
              }}
              className="peer absolute inset-0 z-10 size-full cursor-ew-resize touch-pan-y opacity-0"
            />
            <div aria-hidden="true" style={{ left: `${x}%` }} className={cn(gerak, "pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-primary peer-focus-visible:[&>span]:ring-4 peer-focus-visible:[&>span]:ring-ring/50")}>
              <span className="absolute top-1/2 left-1/2 grid size-13 -translate-1/2 place-items-center rounded-full border-4 border-white bg-primary text-white shadow-lg">
                <ChevronsLeftRight className="size-6" />
              </span>
            </div>
          </div>
          <div className="mt-4 flex justify-between px-2 font-semibold">
            <span>Tulisan kamu</span>
            <span>Ketikan aku</span>
          </div>
          <TombolUtama className="mt-6 w-full lg:hidden">Kirim punyaku</TombolUtama>
        </div>
      </div>
    </section>
  );
}
