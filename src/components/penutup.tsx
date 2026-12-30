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
      <div className="overflow-hidden rounded-[2.5rem] bg-primary py-12 md:rounded-[3.25rem] md:py-16">
        <div className="wadah @container">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <h2 ref={ref} className="text-[min(20cqw,5rem)] leading-[0.95] font-extrabold tracking-[-0.055em] text-white lg:text-[clamp(4rem,6.2vw,5rem)]">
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
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-8 lg:flex-col lg:gap-2">
              <TombolUtama variant="light" className="h-[4.5rem] text-lg min-[351px]:pr-4 min-[351px]:pl-6 md:min-w-80 md:text-xl">
                Kirim catatanku sekarang
              </TombolUtama>
              <a href="#hitung" className="mx-auto flex h-12 items-center rounded-lg px-3 text-lg font-bold underline decoration-2 underline-offset-[6px] outline-none hover:no-underline focus-visible:ring-[3px] focus-visible:ring-white md:mx-0 lg:mx-auto">
                Hitung harganya dulu
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
