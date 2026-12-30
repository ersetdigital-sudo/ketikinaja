import { layanan } from "@/config/situs";
import { cariLayanan, hargaTermurah, rupiah } from "@/lib/pesan";

import { KartuHarga } from "./kartu-harga";

export function Harga() {
  return (
    <section id="harga" className="relative z-10 -mt-12 scroll-mt-0 rounded-t-[2.5rem] bg-background pt-14 md:rounded-t-[3.25rem] md:pt-16">
      <div className="wadah">
        <h2 className="judul">Pilih yang kamu butuh</h2>
        <p className="mt-4 max-w-[60ch] text-lg leading-snug text-muted-foreground">
          Harga jasa ketik di sini mulai {rupiah(hargaTermurah)} per halaman. Ketik biasa jadi {cariLayanan("biasa").waktu}, ketik kilat jadi {cariLayanan("kilat").waktu}.
        </p>
        <div className="mt-8 grid gap-3 md:mt-10 lg:grid-cols-6 lg:gap-4">
          {layanan.map((l) => (
            <KartuHarga key={l.id} id={l.id} />
          ))}
        </div>
        <p className="mt-6 max-w-[60ch] text-muted-foreground">Ada tabel, rumus, atau tulisan yang susah dibaca? Tanya dulu ya, harganya bisa beda.</p>
      </div>
    </section>
  );
}
