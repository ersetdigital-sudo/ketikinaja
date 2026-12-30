import { layanan } from "@/config/situs";

import { KartuHarga } from "./kartu-harga";

export function Harga() {
  return (
    <section id="harga" className="scroll-mt-[-2.5rem] md:scroll-mt-[-3.75rem] relative z-10 -mt-12 rounded-t-[2.5rem] bg-background pt-20 md:rounded-t-[4rem] md:pt-28">
      <div className="wadah">
        <h2 className="judul muncul max-w-[14ch]">Pilih yang kamu butuh</h2>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 md:mt-14 lg:grid-cols-6 lg:gap-4">
          {layanan.map((l) => (
            <KartuHarga key={l.id} id={l.id} />
          ))}
        </div>
        <p className="mt-7 max-w-[60ch] text-muted-foreground">Ada tabel, rumus, atau tulisan yang susah dibaca? Tanya dulu ya, harganya bisa beda.</p>
      </div>
    </section>
  );
}
