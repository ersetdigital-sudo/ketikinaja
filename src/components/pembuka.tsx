import type { CSSProperties } from "react";

import { Button } from "@/components/ui/button";
import { hargaTermurah, rupiah } from "@/lib/pesan";

import { Panggung } from "./panggung";
import { Tenang, TombolUtama } from "./tombol-utama";

const urut = (n: number) => ({ "--urut": n }) as CSSProperties;

export function Pembuka() {
  return (
    <section id="atas" className="latar-senja overflow-clip pt-8 pb-24 md:pt-12 md:pb-32">
      <div className="wadah flex flex-col items-center text-center">
        <p className="naik inline-flex items-baseline gap-1.5 rounded-full bg-white px-5 py-2.5 text-[15px] shadow-kartu" style={urut(0)}>
          Mulai <strong className="text-lg font-extrabold tracking-tight">{rupiah(hargaTermurah)}</strong> per halaman
        </p>
        <h1 className="judul-besar mt-6">
          <span className="naik block" style={urut(1)}>
            Kamu foto,
          </span>
          <span className="naik block text-primary" style={urut(2)}>
            aku ketik.
          </span>
        </h1>
        <p className="naik mt-6 max-w-[34ch] text-lg leading-snug text-foreground/80 md:max-w-[46ch] md:text-xl" style={urut(3)}>
          Catatan tulisan tangan atau file berantakan jadi Word dan PDF yang rapi. Pesannya cukup lewat WhatsApp.
        </p>
        <div className="naik mt-7 flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:gap-3" style={urut(4)}>
          <TombolUtama>Kirim fotonya sekarang</TombolUtama>
          <Button asChild size="lg" variant="outline">
            <a href="#harga">Lihat harga</a>
          </Button>
        </div>
        <div className="naik mt-4" style={urut(5)}>
          <Tenang>Harga disepakati dulu, baru aku ketik.</Tenang>
        </div>
      </div>
      <Panggung />
    </section>
  );
}
