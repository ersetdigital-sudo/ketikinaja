"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, FileDown, FileText, Handshake } from "lucide-react";
import { useInView, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

const langkah = [
  { ikon: Camera, judul: "Fotoin", isi: "Kirim foto catatan atau filenya ke WhatsApp." },
  { ikon: Handshake, judul: "Setuju harganya", isi: "Aku bilang totalnya dan jadinya kapan. Kalau cocok, baru aku ketik." },
  { ikon: FileDown, judul: "Terima filenya", isi: "File rapinya masuk ke chat. Ada salah ketik? Aku benerin gratis." },
];

const muncul = (ya: boolean) => cn("transition-all duration-500 ease-out", ya ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0");

export function Langkah() {
  const ref = useRef<HTMLDivElement>(null);
  const lihat = useInView(ref, { once: true, amount: 0.4 });
  const diam = useReducedMotion();
  const [aktif, setAktif] = useState(2);
  const pegang = useRef(false);

  useEffect(() => {
    if (!lihat || diam) return;
    const t = [0, 1, 2].map((n) =>
      setTimeout(() => {
        if (!pegang.current) setAktif(n);
      }, 200 + n * 2100),
    );
    return () => t.forEach(clearTimeout);
  }, [lihat, diam]);

  return (
    <section id="cara" className="wadah jangkar pt-28 md:pt-40">
      <h2 className="judul muncul">Pesannya tiga langkah</h2>
      <div ref={ref} className="mt-10 grid gap-3 md:mt-14 md:grid-cols-2 md:gap-4">
        <ol className="flex flex-col gap-2 md:gap-3">
          {langkah.map((l, i) => {
            const pilih = i === aktif;
            return (
              <li key={l.judul} className="flex flex-1">
                <button
                  type="button"
                  aria-pressed={pilih}
                  onClick={() => {
                    pegang.current = true;
                    setAktif(i);
                  }}
                  className={cn(
                    "flex w-full cursor-pointer items-center gap-5 rounded-[2rem] p-5 text-left transition-colors duration-500 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60 md:gap-7 md:rounded-[2.75rem] md:p-8",
                    pilih ? "bg-krem" : "hover:bg-krem/50",
                  )}
                >
                  <span className={cn("grid size-14 shrink-0 place-items-center rounded-[1.25rem] transition-colors duration-500 md:size-20 md:rounded-[1.75rem]", pilih ? "bg-primary text-white" : "bg-krem text-pink-tua")}>
                    <l.ikon className="size-6 md:size-9" strokeWidth={1.8} />
                  </span>
                  <span>
                    <span className="block text-[22px] font-extrabold tracking-[-0.03em] md:text-[28px]">
                      {i + 1}. {l.judul}
                    </span>
                    <span className="mt-1 block leading-snug text-muted-foreground md:text-lg">{l.isi}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-b from-krem via-[#ffd9d8] to-[#fb8ba4] p-5 md:rounded-[2.75rem] md:p-9">
          <p className="text-sm font-semibold text-foreground/70">Contoh chat</p>
          <div className="mt-4 flex flex-col gap-3 text-[15px] leading-snug md:mt-6 md:gap-4 md:text-lg">
            <div className={cn(muncul(aktif >= 0), "w-[72%] max-w-72 self-end rounded-[1.6rem] rounded-br-md bg-white p-2.5 shadow-kartu")}>
              <div className="rounded-[1.2rem] bg-krem px-4 py-3 font-tangan text-xl leading-7 font-semibold text-[#8f2443] md:text-2xl md:leading-8" aria-hidden="true">
                bab 1. pendahuluan
                <br />
                latar belakang...
              </div>
              <p className="px-2 pt-2.5 pb-1">Ini 12 halaman ya.</p>
            </div>
            <div className={cn(muncul(aktif >= 1), "w-[82%] max-w-80 rounded-[1.6rem] rounded-bl-md bg-white p-4 shadow-kartu md:px-5")}>
              12 halaman jadi <strong className="font-extrabold">Rp30.000</strong>, selesai 3 hari. Cocok?
            </div>
            <div className={cn(muncul(aktif >= 1), "self-end rounded-[1.6rem] rounded-br-md bg-foreground px-5 py-3.5 text-background delay-300")}>Cocok, gas.</div>
            <div className={cn(muncul(aktif >= 2), "flex w-[82%] max-w-80 items-center gap-3.5 rounded-[1.6rem] rounded-bl-md bg-white p-3 shadow-kartu")}>
              <span className="grid size-13 shrink-0 place-items-center rounded-2xl bg-primary text-white">
                <FileText className="size-6" />
              </span>
              <span>
                <strong className="block font-bold">bab-1.docx</strong>
                <span className="text-sm text-muted-foreground">12 halaman, siap dipakai</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
