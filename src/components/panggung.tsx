"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AlignLeft, Bold, Check, Italic, List, RotateCcw, Underline } from "lucide-react";
import { useInView, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";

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

const condong = (skala: number, miring: number) => (skala === 1 && miring === 0 ? "none" : `scale(${skala}) rotateX(${miring}deg)`);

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

  const { scrollYProgress } = useScroll({ target: wadah, offset: ["start end", "center center"] });
  const miring = useTransform(scrollYProgress, [0, 1], [16, 0]);
  const skala = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const gaya = useTransform(() => condong(skala.get(), miring.get()));
  useMotionValueEvent(gaya, "change", (v) => {
    if (wadah.current && !diam) wadah.current.style.transform = v;
  });

  return (
      <div className="wadah mt-12 lg:mt-14" style={{ perspective: 1400 }}>
        <div
          ref={wadah}
          style={diam ? undefined : { transform: condong(0.94, 16), transformOrigin: "50% 100%" }}
          className="relative mx-auto h-[29.5rem] max-w-[27rem] lg:max-w-[62rem] lg:h-[33rem]"
        >
          {/* HP: catatan difoto */}
          <div className="absolute top-0 left-0 z-10 h-[21rem] w-[13.75rem] rounded-[2.4rem] bg-tinta p-2 shadow-jendela lg:top-6 lg:left-6 lg:z-20 lg:h-[31rem] lg:w-[17rem] lg:rounded-[3rem] lg:p-2.5">
            <div className="relative h-full overflow-hidden rounded-[1.95rem] bg-[#e9d3cd] lg:rounded-[2.4rem]">
              <div className="absolute inset-x-3 top-3 h-[13.5rem] rotate-[-2.5deg] rounded-md bg-krem px-3 pt-2 shadow-[0_14px_24px_-10px_rgb(90_30_45/.5)] lg:inset-x-4 lg:top-9 lg:h-[17.5rem] lg:px-4 lg:pt-3">
                {baris.map((b, i) => (
                  <p
                    key={i}
                    className={cn(
                      "relative flex h-8 items-center border-b border-[#f2c9c9] font-tangan text-[16.5px] leading-none font-semibold whitespace-nowrap text-[#8f2443] transition-colors duration-300 lg:h-10 lg:text-[20px]",
                      i === 0 && "text-[20px] font-bold lg:text-[26px]",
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
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-1.5 top-1.5 h-[14.5rem] w-[calc(100%-0.75rem)] fill-none stroke-white lg:inset-x-2 lg:top-6 lg:h-[19.5rem] lg:w-[calc(100%-1rem)]" strokeWidth="3" strokeLinecap="round">
                {["M2 10V5a3 3 0 0 1 3-3h8", "M87 2h8a3 3 0 0 1 3 3v5", "M98 90v5a3 3 0 0 1-3 3h-8", "M13 98H5a3 3 0 0 1-3-3v-5"].map((d) => (
                  <path key={d} d={d} vectorEffect="non-scaling-stroke" />
                ))}
              </svg>
              <div className="absolute inset-x-0 bottom-0 grid h-[5.25rem] place-items-center bg-tinta lg:h-24">
                <span className="grid size-12 place-items-center rounded-full border-[3px] border-white lg:size-14">
                  <span key={kilat} className={cn("size-9 rounded-full bg-white lg:size-[2.6rem]", kilat > 0 && "animate-in zoom-in-75 duration-300")} />
                </span>
              </div>
              {kilat > 0 && <span key={kilat} className="pointer-events-none absolute inset-0 bg-white opacity-0" style={{ animation: "jepret .7s ease-out" }} />}
            </div>
          </div>

          {/* Jendela dokumen: hasil ketikan */}
          <div className="absolute right-0 bottom-0 z-20 w-[17.25rem] overflow-hidden rounded-[1.6rem] bg-white shadow-jendela lg:top-0 lg:bottom-auto lg:z-10 lg:h-full lg:w-[46rem] lg:rounded-[2.2rem]">
            <div className="flex items-center justify-between gap-3 border-b px-4 py-3 lg:px-7 lg:py-4 lg:pl-[5.5rem]">
              <span className="text-[13px] font-bold lg:text-[15px]">kompos.docx</span>
              <span className="hidden items-center gap-1 text-muted-foreground lg:flex" aria-hidden="true">
                {[Bold, Italic, Underline, AlignLeft, List].map((Ikon, i) => (
                  <span key={i} className={cn("grid size-9 place-items-center rounded-xl", i === 3 && "bg-krem text-foreground")}>
                    <Ikon className="size-[18px]" />
                  </span>
                ))}
              </span>
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-semibold transition-colors duration-300 lg:text-sm",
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
            <div className="h-[13.4rem] px-5 pt-4 text-[13.5px] lg:h-[24.5rem] lg:pt-9 lg:pr-14 lg:pl-[11.5rem] lg:text-[21px]">
              {baris.map((b, i) => {
                const n = Math.max(0, Math.min(b.ketik.length, huruf - awal[i]));
                return (
                  <p key={i} className={cn("flex h-7 items-center tracking-tight whitespace-nowrap lg:h-[3.1rem]", i === 0 && "mb-1 h-9 text-[17px] font-extrabold tracking-[-0.03em] lg:mb-2 lg:h-16 lg:text-[36px]")}>
                    <span className="sr-only">{b.ketik}</span>
                    <span aria-hidden="true">{b.ketik.slice(0, n)}</span>
                    {i === aktif && <span className="caret ml-0.5 h-[1.15em] w-[2.5px] rounded bg-primary" />}
                  </p>
                );
              })}
            </div>
            <div className="flex justify-end border-t px-3 py-2 lg:px-6 lg:py-3">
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
      </div>
  );
}
