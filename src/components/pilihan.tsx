"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

import type { IdLayanan } from "@/config/situs";

type Nilai = { pilih: IdLayanan; setPilih: (id: IdLayanan) => void };

const Konteks = createContext<Nilai | null>(null);

/** Layanan yang dipilih, dipakai bareng oleh kartu harga dan penghitung. */
export function PilihanProvider({ children }: { children: ReactNode }) {
  const [pilih, setPilih] = useState<IdLayanan>("biasa");
  const nilai = useMemo(() => ({ pilih, setPilih }), [pilih]);
  return <Konteks.Provider value={nilai}>{children}</Konteks.Provider>;
}

export function usePilihan() {
  const nilai = useContext(Konteks);
  if (!nilai) throw new Error("usePilihan harus dipakai di dalam PilihanProvider");
  return nilai;
}
