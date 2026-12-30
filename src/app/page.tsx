import { BarBawah } from "@/components/bar-bawah";
import { BukuContoh } from "@/components/buku-contoh";
import { Hitung } from "@/components/hitung";
import { Harga } from "@/components/harga";
import { Kaki } from "@/components/kaki";
import { Langkah } from "@/components/langkah";
import { Navigasi } from "@/components/navigasi";
import { Pembuka } from "@/components/pembuka";
import { Penutup } from "@/components/penutup";
import { PilihanProvider } from "@/components/pilihan";
import { Tanya } from "@/components/tanya";

export default function Halaman() {
  return (
    <PilihanProvider>
      <Navigasi />
      <main>
        <Pembuka />
        <Harga />
        <BukuContoh />
        <Langkah />
        <Hitung />
        <Tanya />
        <Penutup />
      </main>
      <Kaki />
      <BarBawah />
    </PilihanProvider>
  );
}
