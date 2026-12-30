import type { CSSProperties } from "react";
import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { hargaTermurah, rupiah } from "@/lib/pesan";

import { Panggung } from "./panggung";
import { TombolUtama } from "./tombol-utama";

const urut = (n: number) => ({ "--urut": n }) as CSSProperties;

const alasan = [`Mulai ${rupiah(hargaTermurah)} per halaman`, "Harga disepakati dulu"];

export function Pembuka() {
  return (
    <section id="atas" className="overflow-clip bg-pink-muda pt-10 pb-24 lg:pt-8 lg:pb-20">
      <div className="wadah grid gap-12 lg:grid-cols-[1fr_31rem] lg:items-center lg:gap-8 xl:grid-cols-[1fr_37rem]">
        <div>
          <h1 className="judul-besar naik" style={urut(0)}>
            Kamu foto, <br />
            <span className="text-pink-tua">aku ketik.</span>
          </h1>
          <p className="naik mt-5 max-w-[38ch] text-lg leading-snug text-foreground/80 xl:text-xl xl:leading-snug" style={urut(1)}>
            Jasa ketik online buat catatan tulisan tangan atau file berantakan. Jadi Word dan PDF yang rapi, pesannya cukup lewat WhatsApp.
          </p>
          <div className="naik mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3" style={urut(2)}>
            <TombolUtama>Kirim fotonya sekarang</TombolUtama>
            <Button asChild size="lg" variant="outline">
              <a href="#harga">Lihat harga</a>
            </Button>
          </div>
          <ul className="naik mt-5 flex flex-wrap gap-x-6 gap-y-2 font-semibold" style={urut(3)}>
            {alasan.map((a) => (
              <li key={a} className="flex items-center gap-2">
                <Check className="size-[18px] text-pink-tua" strokeWidth={3} /> {a}
              </li>
            ))}
          </ul>
        </div>
        <Panggung />
      </div>
    </section>
  );
}
