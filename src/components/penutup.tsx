import { Check } from "lucide-react";

import { hargaTermurah, rupiah } from "@/lib/pesan";

import { TombolUtama } from "./tombol-utama";

/* Catatan yang difoto dan hasil ketikannya, nongol di tepi atas bagian pink. */
function Hasil() {
  return (
    <div aria-hidden="true" className="mx-auto -mt-20 flex w-fit items-start text-left">
      <div className="-rotate-6 rounded-xl bg-krem px-5 py-3 font-tangan text-xl leading-8 font-semibold text-[#8f2443] shadow-[0_14px_30px_-10px_rgb(110_15_45/.45)]">
        <p className="border-b border-[#f2c9c9]">rapat senin</p>
        <p className="border-b border-[#f2c9c9]">
          <s>jam 8</s> jam 9
        </p>
        <p>bawa laporan!</p>
      </div>
      <div className="mt-7 -ml-1 rotate-3 rounded-xl bg-white px-5 py-4 shadow-[0_14px_30px_-10px_rgb(110_15_45/.45)]">
        <p className="flex items-center gap-2 text-lg font-extrabold tracking-[-0.03em]">
          Rapat Senin <Check className="size-4 text-pink-tua" strokeWidth={3} />
        </p>
        <p className="mt-1 text-[15px] leading-snug">
          Pukul 09.00.
          <br />
          Bawa laporan.
        </p>
      </div>
    </div>
  );
}

export function Penutup() {
  return (
    <section id="penutup" className="flow-root mt-44 bg-primary px-5 pb-14 text-center md:mt-52 md:pb-16">
      <Hasil />
      <h2 className="judul mx-auto mt-8 text-white">Fotoin catatannya, terus tidur.</h2>
      <p className="mx-auto mt-4 max-w-[38ch] text-lg leading-snug font-semibold">Mulai {rupiah(hargaTermurah)} per halaman. Harganya kita sepakatin dulu, salah ketik aku benerin gratis.</p>
      <TombolUtama variant="light" className="mt-7 text-lg min-[351px]:pr-3">
        Kirim catatanku
      </TombolUtama>
    </section>
  );
}
