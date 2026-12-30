"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { situs } from "@/config/situs";
import { kirimFoto, waSiap } from "@/lib/pesan";
import { cn } from "@/lib/utils";

import { Logo } from "./logo";

const menu = [
  ["harga", "Harga"],
  ["contoh", "Contoh"],
  ["cara", "Cara pesan"],
  ["tanya", "Tanya jawab"],
];

export function Navigasi() {
  const [turun, setTurun] = useState(false);
  const [aktif, setAktif] = useState("");

  useEffect(() => {
    const cek = () => setTurun(scrollY > 8);
    cek();
    addEventListener("scroll", cek, { passive: true });

    // tandai menu dari bagian yang sedang ada di tengah layar
    const pengamat = new IntersectionObserver(
      (catatan) => catatan.forEach((c) => setAktif((a) => (c.isIntersecting ? c.target.id : a === c.target.id ? "" : a))),
      { rootMargin: "-45% 0px -54% 0px" },
    );
    menu.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) pengamat.observe(el);
    });
    return () => {
      removeEventListener("scroll", cek);
      pengamat.disconnect();
    };
  }, []);

  return (
    <>
      {situs.draf && !waSiap && (
        <p className="bg-foreground px-4 py-2 text-center text-sm text-background">Masih draf, nomor WhatsApp belum diisi.</p>
      )}
      <header className={cn("sticky top-0 z-40 border-b bg-background transition-colors duration-300", turun ? "border-border" : "border-transparent")}>
        <div className="wadah flex h-16 items-center gap-3 md:gap-8 md:h-[4.75rem]">
          <a href="#atas" className="mr-auto flex rounded-xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60">
            <Logo />
          </a>
          <nav aria-label="Menu" className="hidden h-full gap-7 md:flex lg:gap-9">
            {menu.map(([id, nama]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={aktif === id ? "true" : undefined}
                className="relative flex h-full items-center rounded-lg font-medium text-muted-foreground transition-colors outline-none after:absolute after:inset-x-0 after:-bottom-px after:h-[3px] after:origin-left after:scale-x-0 after:rounded-full after:bg-primary after:transition-transform after:duration-300 hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/60 aria-[current]:text-foreground aria-[current]:after:scale-x-100"
              >
                {nama}
              </a>
            ))}
          </nav>
          <nav aria-label="Menu singkat" className="-mr-2 flex text-[15px] font-semibold md:hidden">
            <a href="#harga" className="flex h-11 items-center rounded-lg px-2.5 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60 max-[350px]:hidden">
              Harga
            </a>
            <a href="#cara" className="flex h-11 items-center rounded-lg px-2.5 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60">
              Cara pesan
            </a>
          </nav>
          <Button asChild className="hidden h-12 px-6 text-base md:inline-flex">
            <a {...kirimFoto}>Kirim foto</a>
          </Button>
        </div>
      </header>
    </>
  );
}
