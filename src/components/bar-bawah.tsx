"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { hargaTermurah, kirimFoto, rupiah } from "@/lib/pesan";
import { cn } from "@/lib/utils";

/** Di bagian ini tombol kirimnya sudah ada, jadi barnya sembunyi. */
const sembunyiDi = ["atas", "hitung", "penutup", "kaki"];

/** Bar ajakan yang menempel di bawah layar HP. */
export function BarBawah() {
  const [tampil, setTampil] = useState(false);

  useEffect(() => {
    const terlihat = new Set(["atas"]);
    const pengamat = new IntersectionObserver((catatan) => {
      catatan.forEach((c) => (c.isIntersecting ? terlihat.add(c.target.id) : terlihat.delete(c.target.id)));
      setTampil(terlihat.size === 0);
    });
    sembunyiDi.forEach((id) => {
      const el = document.getElementById(id);
      if (el) pengamat.observe(el);
    });
    return () => pengamat.disconnect();
  }, []);

  return (
    <aside
      aria-label="Pesan sekarang"
      inert={!tampil}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t bg-background px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-[translate,visibility] duration-300 ease-out md:hidden",
        tampil ? "translate-y-0" : "invisible translate-y-full",
      )}
    >
      <p className="leading-tight">
        <span className="block text-sm text-muted-foreground">Mulai per halaman</span>
        <strong className="text-[22px] font-extrabold tracking-[-0.03em]">{rupiah(hargaTermurah)}</strong>
      </p>
      <Button asChild variant="pink" className="h-[3.25rem] px-6 text-[19px] font-bold tracking-tight">
        <a {...kirimFoto}>
          <MessageCircle className="size-5" /> Kirim foto
        </a>
      </Button>
    </aside>
  );
}
