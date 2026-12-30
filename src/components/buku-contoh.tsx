import type { ReactNode } from "react";

import PageFlip from "@/components/kokonutui/page-flip";

import { TandaK } from "./logo";
import { TombolUtama } from "./tombol-utama";

/* Buku contoh: halaman kiri tulisan tangan, halaman kanan hasil ketikannya.
   Ukuran huruf memakai cqw supaya ikut lebar halaman bukunya. */

function Tulis({ judul, isi }: { judul: string; isi: ReactNode[] }) {
  return (
    <div className="size-full bg-krem px-[9cqw] pt-[10cqw] font-tangan text-[8cqw] leading-none font-semibold text-[#8f2443]">
      <p className="mb-[4cqw] text-[10.5cqw] font-bold">{judul}</p>
      {[...isi, "", "", ""].map((b, i) => (
        <p key={i} className="flex h-[15.5cqw] items-center border-b border-[#f2c9c9] whitespace-nowrap">
          {b}
        </p>
      ))}
    </div>
  );
}

function Ketik({ judul, children }: { judul: string; children: ReactNode }) {
  return (
    <div className="size-full bg-white px-[9cqw] pt-[11cqw] text-[6.2cqw] leading-snug">
      <h3 className="mb-[6cqw] text-[8.6cqw] leading-[1.05] font-extrabold tracking-tight">{judul}</h3>
      {children}
    </div>
  );
}

const kas = [
  ["Iuran 30 siswa", "300.000", ""],
  ["Spidol", "", "45.000"],
  ["Fotokopi", "", "60.000"],
];

const halaman = [
  <div key="sampul" className="flex size-full flex-col justify-between bg-primary p-[9cqw] text-white">
    <TandaK className="size-[17cqw] [&_rect]:fill-white/20" />
    <p className="text-[14cqw] leading-[0.95] font-extrabold tracking-[-0.05em]">Dari catatan jadi ketikan</p>
  </div>,
  <Tulis
    key="tulis-1"
    judul="fotosintesis"
    isi={["- tumbuhan bikin makanan", "- butuh cahaya, air, CO2", <span key="c">- hasilnya <s>gula</s> glukosa + O2</span>, "- tjd di kloroplas (daun)"]}
  />,
  <Ketik key="ketik-1" judul="Fotosintesis">
    <p className="mb-[6cqw]">Fotosintesis adalah cara tumbuhan membuat makanannya sendiri.</p>
    <ul className="list-disc space-y-[4.5cqw] pl-[6cqw] marker:text-primary">
      <li>Bahan: cahaya, air, dan karbon dioksida.</li>
      <li>Hasil: glukosa dan oksigen.</li>
      <li>Tempat: kloroplas pada daun.</li>
    </ul>
  </Ketik>,
  <Tulis key="tulis-2" judul="kas kelas nov" isi={["iuran 30 org = 300rb", "spidol 45rb", <span key="c">fotokopi <s>50</s> 60rb</span>, "sisa 195rb"]} />,
  <Ketik key="ketik-2" judul="Kas Kelas November">
    <table className="w-full border-collapse text-[5.1cqw] [&_:is(td,th)]:px-[1.5cqw] [&_:is(td,th)]:py-[3.6cqw] tabular-nums">
      <thead>
        <tr className="bg-pink-muda text-left">
          {["Keterangan", "Masuk", "Keluar"].map((k, i) => (
            <th key={k} className={i ? "text-right font-bold" : "font-bold"}>
              {k}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {kas.map(([a, b, c]) => (
          <tr key={a} className="border-b">
            <td>{a}</td>
            <td className="text-right">{b}</td>
            <td className="text-right">{c}</td>
          </tr>
        ))}
        <tr className="font-extrabold">
          <td>Sisa</td>
          <td colSpan={2} className="text-right">
            195.000
          </td>
        </tr>
      </tbody>
    </table>
  </Ketik>,
  <div key="penutup" className="flex size-full items-end bg-primary p-[9cqw] text-[12cqw] leading-none font-extrabold tracking-[-0.045em] text-white">
    Yang nulis kamu, yang ngetik aku.
  </div>,
];

export function BukuContoh() {
  return (
    <section id="contoh" className="wadah jangkar pt-28 md:pt-40">
      <h2 className="judul muncul text-center">Balik halamannya, lihat bedanya</h2>
      <div className="mt-10 rounded-[2rem] bg-gradient-to-b from-pink-muda to-[#ffbcc8] px-5 py-7 md:mt-14 md:rounded-[3.25rem] md:px-10 md:py-14">
        <PageFlip pages={halaman} className="mx-auto md:max-w-[52rem]" />
      </div>
      <div className="mt-3 flex flex-col gap-6 rounded-[2rem] bg-krem p-6 md:mt-4 md:flex-row md:items-center md:justify-between md:rounded-[3.25rem] md:py-10 md:pr-10 md:pl-14">
        <div>
          <p className="text-[28px] leading-[1.05] font-extrabold tracking-[-0.035em] md:text-[40px]">Catatanmu kayak gini juga?</p>
          <p className="mt-2 text-muted-foreground md:text-lg">Banyak coretannya juga boleh. Fotoin aja dulu.</p>
        </div>
        <TombolUtama>Kirim punyaku</TombolUtama>
      </div>
    </section>
  );
}
