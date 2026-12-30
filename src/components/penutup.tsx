"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

import { situs } from "@/config/situs";
import { cn } from "@/lib/utils";

import { TombolUtama } from "./tombol-utama";

const kata = situs.nama.toUpperCase().split(" ");
const semua = kata.join("");

export function Penutup() {
  const ref = useRef<HTMLDivElement>(null);
  const lihat = useInView(ref, { once: true, amount: 0.7 });
  const diam = useReducedMotion();
  const [tekan, setTekan] = useState(-1);

  // tuts tertekan satu-satu, seperti sedang mengetik namanya
  useEffect(() => {
    if (!lihat || diam) return;
    const t = [...semua, ""].map((_, i) => setTimeout(() => setTekan(i < semua.length ? i : -1), 300 + i * 150));
    return () => t.forEach(clearTimeout);
  }, [lihat, diam]);

  return (
    <section id="penutup" className="px-3 pt-28 md:px-5 md:pt-40">
      <div className="latar-senja overflow-hidden rounded-[2.5rem] px-4 pt-16 pb-16 text-center md:rounded-[4rem] md:pt-28 md:pb-28">
        <div ref={ref} aria-hidden="true" className="flex flex-wrap justify-center gap-x-6 gap-y-3 md:gap-x-10">
          {kata.map((k, a) => (
            <div key={k} className="flex gap-1.5 md:gap-2.5">
              {[...k].map((h, b) => {
                const no = kata.slice(0, a).join("").length + b;
                return (
                  <span
                    key={b}
                    className={cn(
                      "grid aspect-square w-[clamp(2.3rem,6.3vw,5rem)] place-items-center rounded-[28%] text-[clamp(1.25rem,3.3vw,2.6rem)] font-extrabold transition-all duration-150 select-none hover:translate-y-1.5 hover:shadow-none",
                      a ? "bg-primary text-white shadow-[0_7px_0_#cf3f62]" : "bg-white text-tinta shadow-[0_7px_0_#f3d9d2]",
                      no === tekan && "translate-y-1.5 shadow-none",
                    )}
                  >
                    {h}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
        <h2 className="judul mx-auto mt-14 max-w-[13ch] md:mt-20 md:text-[5.5rem]">Fotoin catatannya, terus tidur.</h2>
        <div className="mx-auto mt-10 flex max-w-md flex-col gap-1.5">
          <TombolUtama variant="light" className="h-[4.5rem] text-[21px] min-[351px]:pr-4">
            Kirim catatanku sekarang
          </TombolUtama>
          <a href="#hitung" className="mx-auto flex h-12 items-center rounded-lg px-3 font-semibold underline decoration-2 underline-offset-[6px] outline-none hover:no-underline focus-visible:ring-[3px] focus-visible:ring-ring/60">
            Hitung harganya dulu
          </a>
        </div>
      </div>
    </section>
  );
}
