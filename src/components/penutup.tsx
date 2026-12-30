"use client";

import { useRef } from "react";
import { useInView } from "motion/react";

import { cn } from "@/lib/utils";

import { TombolUtama } from "./tombol-utama";

const tidur = "terus tidur.";

export function Penutup() {
  const ref = useRef<HTMLHeadingElement>(null);
  const lihat = useInView(ref, { once: true, amount: 0.9 });

  return (
    <section id="penutup" className="px-3 pt-28 md:px-5 md:pt-40">
      <div className="overflow-hidden rounded-[2.5rem] bg-primary py-14 md:rounded-[4rem] md:py-24">
        <div className="wadah @container relative">
          <h2 ref={ref} className="text-[20cqw] leading-[0.95] font-extrabold tracking-[-0.055em] text-white md:text-[12.9cqw]">
            <span className="sr-only">Fotoin catatannya, terus tidur.</span>
            <span aria-hidden="true" className="block">
              Fotoin <br className="md:hidden" />
              catatannya,
            </span>
            {/* hurufnya menipis satu-satu, seperti ketiduran */}
            <span aria-hidden="true" className="block whitespace-pre">
              {[...tidur].map((h, i) => (
                <span key={i} style={{ transitionDelay: `${500 + i * 90}ms` }} className={cn("duration-1000 ease-out motion-safe:transition-[font-weight]", lihat && "font-light")}>
                  {h}
                </span>
              ))}
            </span>
          </h2>
          <div className="mt-12 flex flex-col gap-2 md:mt-16 md:flex-row md:items-center md:gap-8">
            <TombolUtama variant="light" className="h-[4.5rem] text-lg min-[351px]:pr-4 min-[351px]:pl-6 md:min-w-96 md:text-[21px]">
              Kirim catatanku sekarang
            </TombolUtama>
            <a href="#hitung" className="mx-auto flex h-12 items-center rounded-lg px-3 text-lg font-bold underline decoration-2 underline-offset-[6px] outline-none hover:no-underline focus-visible:ring-[3px] focus-visible:ring-white md:mx-0">
              Hitung harganya dulu
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
