import { Check, FileText } from "lucide-react";

import { hargaTermurah, rupiah } from "@/lib/pesan";

import { TombolUtama } from "./tombol-utama";

const jaminan = ["Harga disepakati dulu, baru aku ketik", "Ada salah ketik? Aku benerin gratis"];

/* Catatan yang difoto dan dokumen jadinya. Bagian bawahnya sengaja terpotong tepi. */
function Hasil() {
  return (
    <div aria-hidden="true" className="relative mx-auto h-64 w-full max-w-[29rem] lg:h-full lg:min-h-[23rem]">
      <div className="absolute top-3 left-0 h-[26rem] w-[52%] -rotate-6 rounded-xl bg-krem px-5 pt-5 font-tangan text-[1.3rem] leading-9 font-semibold whitespace-nowrap text-[#8f2443] lg:top-16 lg:text-[1.65rem] lg:leading-[2.9rem]">
        {["rapat senin", <span key="j"><s>jam 8</s> jam 9</span>, "bawa laporan!", "absen dulu", "", ""].map((b, i) => (
          <p key={i} className="h-9 border-b border-[#f2c9c9] lg:h-[2.9rem]">
            {b}
          </p>
        ))}
      </div>
      <div className="absolute top-10 right-0 h-[26rem] w-[60%] rotate-2 overflow-hidden rounded-xl bg-white text-foreground shadow-[0_24px_60px_rgb(0_0_0/.45)] lg:top-12">
        <p className="flex items-center gap-2 border-b px-4 py-3 text-sm font-bold lg:px-6">
          <FileText className="size-4 text-pink-tua" /> rapat-senin.docx
        </p>
        <div className="px-4 pt-4 lg:px-6 lg:pt-6">
          <p className="text-xl font-extrabold tracking-[-0.03em] lg:text-[1.75rem]">Rapat Senin</p>
          <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-[15px] marker:font-bold marker:text-pink-tua lg:mt-4 lg:space-y-2.5 lg:text-lg">
            <li>Mulai pukul 09.00.</li>
            <li>Bawa laporan.</li>
            <li>Isi absen dulu.</li>
          </ol>
        </div>
      </div>
    </div>
  );
}

export function Penutup() {
  return (
    <section id="penutup" className="mt-28 overflow-hidden bg-tinta text-white md:mt-32">
      <div className="wadah grid gap-10 pt-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pt-0">
        <div className="lg:self-center lg:py-14">
          <h2 className="judul">
            Fotoin catatannya, <br />
            terus tidur.
          </h2>
          <p className="mt-4 max-w-[36ch] text-lg leading-snug text-white/80">Mulai {rupiah(hargaTermurah)} per halaman. File rapinya aku kirim balik ke chat kamu.</p>
          <TombolUtama className="mt-7 max-md:w-full">Kirim catatanku</TombolUtama>
          <ul className="mt-6 space-y-2 font-medium text-white/90">
            {jaminan.map((j) => (
              <li key={j} className="flex items-center gap-2.5">
                <Check className="size-[18px] shrink-0 text-[#ffb9c6]" strokeWidth={3} /> {j}
              </li>
            ))}
          </ul>
        </div>
        <Hasil />
      </div>
    </section>
  );
}
