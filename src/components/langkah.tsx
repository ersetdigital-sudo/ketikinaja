import type { ReactNode } from "react";
import { FileText } from "lucide-react";

import { cariLayanan, rupiah } from "@/lib/pesan";
import { cn } from "@/lib/utils";

const biasa = cariLayanan("biasa");
const halaman = 12;

const bayang = "shadow-[0_10px_24px_-10px_rgb(110_15_45/.35)]";

/* Balon chat: kanan dari pembeli, kiri dari kita. */
function Balon({ kanan, className, children }: { kanan?: boolean; className?: string; children: ReactNode }) {
  return <div className={cn("w-fit rounded-[1.25rem]", bayang, kanan ? "self-end rounded-br-md" : "self-start rounded-bl-md", className)}>{children}</div>;
}

const langkah = [
  {
    judul: "Fotoin",
    isi: "Kirim foto catatan atau filenya ke WhatsApp.",
    latar: "bg-krem",
    chat: (
      <Balon kanan className="w-[82%] bg-white p-2">
        <div className="overflow-hidden rounded-[0.9rem] bg-[#d9b9b4] px-6 pt-5">
          <div className="-rotate-3 rounded-t-md bg-krem px-4 pt-2 pb-4 font-tangan text-[1.35rem] leading-8 font-semibold whitespace-nowrap text-[#8f2443]">
            <p className="border-b border-[#f2c9c9]">bab 1. pendahuluan</p>
            <p className="border-b border-[#f2c9c9]">latar belakang...</p>
          </div>
        </div>
        <p className="px-2 pt-2 pb-1">Ini {halaman} halaman ya.</p>
      </Balon>
    ),
  },
  {
    judul: "Setuju harganya",
    isi: "Aku bilang totalnya dan jadinya kapan. Kalau cocok, baru aku ketik.",
    latar: "bg-pink-muda",
    chat: (
      <>
        <Balon className="w-[82%] bg-white px-5 py-4">
          <p>{halaman} halaman jadi</p>
          <p className="text-[2.1rem] leading-tight font-extrabold tracking-[-0.045em]">{biasa.harga && rupiah(biasa.harga * halaman)}</p>
          <p>Selesai {biasa.waktu}. Cocok?</p>
        </Balon>
        <Balon kanan className="bg-foreground px-5 py-3 font-medium text-background">
          Cocok, gas.
        </Balon>
      </>
    ),
  },
  {
    judul: "Terima filenya",
    isi: "File rapinya masuk ke chat. Ada salah ketik? Aku benerin gratis.",
    latar: "bg-pink-tua",
    chat: (
      <Balon className="w-[82%] bg-white p-2">
        <div className="overflow-hidden rounded-[0.9rem] bg-muted px-6 pt-5">
          <div className="rounded-t-md bg-white px-4 pt-3 pb-3 text-[13px] leading-snug">
            <p className="text-[1.05rem] font-extrabold tracking-[-0.03em]">Bab 1. Pendahuluan</p>
            <p className="mt-1.5 font-bold">1.1 Latar Belakang</p>
            <span className="mt-2 block h-1.5 rounded-full bg-[#ecdedb]" />
          </div>
        </div>
        <p className="flex items-center gap-2 px-2 pt-2 pb-1 font-bold">
          <FileText className="size-[18px] text-pink-tua" /> bab-1.docx
        </p>
      </Balon>
    ),
  },
];

export function Langkah() {
  return (
    <section id="cara" className="wadah jangkar pt-28 md:pt-40">
      <h2 className="judul">Pesannya tiga langkah</h2>
      <ol className="mt-8 grid gap-8 md:mt-10 md:gap-4 lg:grid-cols-3">
        {langkah.map((l, i) => (
          <li key={l.judul} className="md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:items-center md:max-lg:gap-8">
            <div aria-hidden="true" className={cn("flex h-60 flex-col justify-center gap-3 rounded-[2rem] px-5 text-[15px] leading-snug lg:px-7", l.latar)}>
              {l.chat}
            </div>
            <div>
              <h3 className="mt-5 text-[22px] leading-tight font-extrabold tracking-[-0.03em] lg:text-2xl">
                {i + 1}. {l.judul}
              </h3>
              <p className="mt-1.5 max-w-[34ch] leading-snug text-muted-foreground lg:text-[17px]">{l.isi}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
