import { layanan, situs, type IdLayanan } from "@/config/situs";

export const rupiah = (n: number) => "Rp" + n.toLocaleString("id-ID");

export const cariLayanan = (id: IdLayanan) => layanan.find((l) => l.id === id) ?? layanan[0];

export const hargaTermurah = Math.min(...layanan.flatMap((l) => (l.harga ? [l.harga] : [])));

export const nomorWa = situs.whatsapp.replace(/\D/g, "").replace(/^0/, "62");
export const waSiap = nomorWa.length >= 10;

export function buatPesan(id: IdLayanan, jumlah: number, catatan: string) {
  const l = cariLayanan(id);
  return [
    `Halo ${situs.nama}, aku mau titip ketikan.\n`,
    `Layanan: ${l.nama}${l.waktu ? ` (${l.waktu})` : ""}`,
    `Jumlah: sekitar ${jumlah} ${l.satuan}`,
    l.harga ? `Perkiraan: ${rupiah(l.harga * jumlah)}` : "",
    catatan.trim() ? `Catatan: ${catatan.trim()}` : "",
    "\nHabis ini aku kirim foto atau filenya ya.",
  ]
    .filter(Boolean)
    .join("\n");
}

/** Pesan pembuka untuk tombol yang langsung mengajak kirim foto. */
const pesanFoto = `Halo ${situs.nama}, aku mau titip ketikan. Habis ini aku kirim fotonya, kira-kira jadi berapa ya?`;

export const tautanWa = (pesan: string) => `https://wa.me/${nomorWa}?text=${encodeURIComponent(pesan)}`;

/** Dipakai semua tombol "kirim". Selama nomor kosong, tombolnya membuka penghitung harga supaya tidak ada tombol mati. */
export const kirimFoto = waSiap ? { href: tautanWa(pesanFoto), target: "_blank", rel: "noopener" } : { href: "#hitung" };
