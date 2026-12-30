import { BarBawah } from "@/components/bar-bawah";
import { DataTerstruktur } from "@/components/data-terstruktur";
import { Contoh } from "@/components/contoh";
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
      <DataTerstruktur />
      <Navigasi />
      <main>
        <Pembuka />
        <Harga />
        <Contoh />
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
