"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { useInView, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

/* Tiap baris: yang difoto, lalu hasil ketikannya. */
const baris = [
  { tulis: "cara bikin kompos", ketik: "Cara Membuat Kompos" },
  { tulis: "1. lubangi dasar ember", ketik: "1. Lubangi dasar ember." },
  { tulis: "2. isi tanah tipis2 dulu", ketik: "2. Isi tanah tipis-tipis dahulu." },
  { tulis: "masukin sisa dapur", coret: "kasih", nomor: "3. ", ketik: "3. Masukkan sisa dapur." },
  { tulis: "4. tutup pake daun kering", ketik: "4. Tutup dengan daun kering." },
  { tulis: "5. aduk seminggu 2x !!", ketik: "5. Aduk dua kali seminggu." },
];

const total = baris.reduce((n, b) => n + b.ketik.length, 0);
const awal = baris.map((_, i) => baris.slice(0, i).reduce((n, b) => n + b.ketik.length, 0));

/** Momen utama: catatan difoto, dibaca baris demi baris, lalu terketik di dokumen. */
export function Panggung() {
  const wadah = useRef<HTMLDivElement>(null);
  const terlihat = useInView(wadah, { once: true, amount: 0.35 });
  const diam = useReducedMotion();
  const [huruf, setHuruf] = useState(total);
  const [kilat, setKilat] = useState(0);
  const jeda = useRef<ReturnType<typeof setTimeout>>(undefined);

  const mulai = useCallback(() => {
    clearTimeout(jeda.current);
    setKilat((k) => k + 1);
    setHuruf(0);
    let n = 0;
    const ketuk = () => {
      n += 1;
      setHuruf(n);
      if (n >= total) return;
      const gantiBaris = awal.includes(n);
      jeda.current = setTimeout(ketuk, gantiBaris ? 380 : 24 + (n % 5) * 9);
    };
    jeda.current = setTimeout(ketuk, 950);
  }, []);

  useEffect(() => {
    if (!terlihat || diam) return;
    const t = setTimeout(mulai, 500);
    return () => {
      clearTimeout(t);
      clearTimeout(jeda.current);
    };
  }, [terlihat, diam, mulai]);

  const selesai = huruf >= total;
  const aktif = selesai ? -1 : Math.max(0, awal.findLastIndex((a) => a <= huruf));

  return (
    <div ref={wadah} className="relative mx-auto h-[29.5rem] w-full max-w-[27rem] lg:h-[25.5rem] lg:max-w-none">
      {/* HP: catatan difoto */}
      <div className="absolute top-0 left-0 z-10 h-[21rem] w-[13.75rem] rounded-[2.4rem] bg-tinta p-2 shadow-jendela lg:z-20 lg:h-full">
        <div className="relative h-full overflow-hidden rounded-[1.95rem] bg-[#e9d3cd]">
          <div className="absolute inset-x-3 top-3 h-[13.5rem] rotate-[-2.5deg] rounded-md bg-krem px-3 pt-2 shadow-[0_14px_24px_-10px_rgb(90_30_45/.5)] lg:top-7 lg:h-[14.5rem]">
            {baris.map((b, i) => (
              <p
                key={i}
                className={cn(
                  "relative flex h-8 items-center border-b border-[#f2c9c9] font-tangan text-[16.5px] leading-none font-semibold whitespace-nowrap text-[#8f2443] transition-colors duration-300 lg:h-[2.1rem]",
                  i === 0 && "text-[20px] font-bold",
                )}
              >
                <span
                  className={cn(
                    "absolute -inset-x-1.5 inset-y-0.5 origin-left rounded bg-primary/25 transition-transform duration-500 ease-out",
                    i === aktif ? "scale-x-100" : "scale-x-0",
                  )}
                />
                <span className="relative">
                  {b.nomor}
                  {b.coret && <s className="mr-1 decoration-2">{b.coret}</s>}
                  {b.tulis}
                </span>
              </p>
            ))}
          </div>
          {/* bingkai kamera */}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-1.5 top-1.5 h-[14.5rem] w-[calc(100%-0.75rem)] fill-none stroke-white lg:top-4 lg:h-[16.5rem]" strokeWidth="3" strokeLinecap="round">
            {["M2 10V5a3 3 0 0 1 3-3h8", "M87 2h8a3 3 0 0 1 3 3v5", "M98 90v5a3 3 0 0 1-3 3h-8", "M13 98H5a3 3 0 0 1-3-3v-5"].map((d) => (
              <path key={d} d={d} vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
          <div className="absolute inset-x-0 bottom-0 grid h-[5.25rem] place-items-center bg-tinta">
            <span className="grid size-12 place-items-center rounded-full border-[3px] border-white">
              <span key={kilat} className={cn("size-9 rounded-full bg-white", kilat > 0 && "animate-in zoom-in-75 duration-300")} />
            </span>
          </div>
          {kilat > 0 && <span key={kilat} className="pointer-events-none absolute inset-0 bg-white opacity-0" style={{ animation: "jepret .7s ease-out" }} />}
        </div>
      </div>

      {/* Jendela dokumen: hasil ketikan */}
      <div className="absolute right-0 bottom-0 z-20 w-[17.25rem] overflow-hidden rounded-[1.6rem] bg-white shadow-jendela lg:top-7 lg:bottom-auto lg:left-[12.25rem] lg:z-10 lg:w-auto">
        <div className="flex items-center justify-between gap-3 border-b px-4 py-3 lg:pr-5 lg:pl-12">
          <span className="text-[13px] font-bold xl:text-[15px]">kompos.docx</span>
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-semibold transition-colors duration-300",
              selesai ? "bg-pink-muda text-pink-tua" : "bg-krem text-foreground",
            )}
          >
            {selesai ? (
              <>
                <Check className="size-3.5" strokeWidth={3} /> Rapi
              </>
            ) : (
              "Mengetik"
            )}
          </span>
        </div>
        <div className="h-[13.4rem] px-5 pt-4 text-[13.5px] lg:h-[15rem] lg:pt-5 lg:pr-4 lg:pl-12 lg:text-[15px] xl:text-[18px]">
          {baris.map((b, i) => {
            const n = Math.max(0, Math.min(b.ketik.length, huruf - awal[i]));
            return (
              <p key={i} className={cn("flex h-7 items-center tracking-tight whitespace-nowrap lg:h-8", i === 0 && "mb-1 h-9 text-[17px] font-extrabold tracking-[-0.03em] lg:mb-2 lg:text-[21px] xl:text-[27px]")}>
                <span className="sr-only">{b.ketik}</span>
                <span aria-hidden="true">{b.ketik.slice(0, n)}</span>
                {i === aktif && <span className="caret ml-0.5 h-[1.15em] w-[2.5px] rounded bg-primary" />}
              </p>
            );
          })}
        </div>
        <div className="flex justify-end border-t px-3 py-2">
          <button
            type="button"
            onClick={mulai}
            className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-semibold text-muted-foreground transition-colors outline-none hover:bg-krem hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/60"
          >
            <RotateCcw className="size-4" /> Ulangi
          </button>
        </div>
      </div>
    </div>
  );
}
