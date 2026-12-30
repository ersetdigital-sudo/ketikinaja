import { FileText, Mail, PenLine, Table2, Zap, type LucideIcon } from "lucide-react";

export type IdLayanan = "biasa" | "kilat" | "rapi" | "tabel" | "surat";

export type Layanan = {
  id: IdLayanan;
  nama: string;
  ket: string;
  satuan: string;
  /** Angka saja, tanpa titik. Isi null kalau mau tampil "Tanya dulu". */
  harga: number | null;
  /** Lama pengerjaan. Kosongkan "" kalau disepakati di chat. */
  waktu: string;
  ikon: LucideIcon;
};

/* ============================================================
   PENGATURAN: semua yang sering diganti ada di berkas ini
   ============================================================ */
export const situs = {
  nama: "Ketikin Aja",
  /** Alamat situs tanpa garis miring di akhir. Ganti kalau sudah pakai domain sendiri. */
  url: "https://ketikinaja-three.vercel.app",
  judul: "Jasa Ketik Online Mulai Rp2.500 per Halaman | Ketikin Aja",
  deskripsi:
    "Jasa ketik online dari foto, scan, atau tulisan tangan jadi Word dan PDF yang rapi. Mulai Rp2.500 per halaman, bisa jadi 1 hari. Pesan lewat WhatsApp.",

  /** Boleh ditulis 0812... atau 62812... Selama kosong, tombol kirim membuka penghitung harga. */
  whatsapp: "6289601062990",

  /** true = tampilkan tanda "masih draf" selama nomor WhatsApp kosong. */
  draf: true,
};

export const layanan: Layanan[] = [
  { id: "biasa", nama: "Ketik biasa", ket: "Dari foto, scan, atau tulisan tangan.", satuan: "halaman", harga: 2500, waktu: "3 hari", ikon: PenLine },
  { id: "kilat", nama: "Ketik kilat", ket: "Sama rapinya, buat yang udah mepet.", satuan: "halaman", harga: 5000, waktu: "1 hari", ikon: Zap },
  { id: "rapi", nama: "Rapihin dokumen", ket: "Margin, spasi, nomor halaman, daftar isi.", satuan: "halaman", harga: 3000, waktu: "", ikon: FileText },
  { id: "tabel", nama: "Tabel ke Excel", ket: "Dari foto tabel atau catatan angka.", satuan: "halaman", harga: null, waktu: "", ikon: Table2 },
  { id: "surat", nama: "Surat dan CV", ket: "Isinya dari kamu, tampilannya aku rapiin.", satuan: "dokumen", harga: null, waktu: "", ikon: Mail },
];

export const tanyaJawab = [
  { t: "Bisa sekalian kerjain tugasnya?", singkat: "Nggak bisa.", j: "Yang mikir tetap kamu. Aku bagian ngetik dan ngerapiin aja." },
  { t: "Tulisanku kayak resep dokter, gimana?", singkat: "Fotoin aja.", j: "Kata yang aku ragu bakal aku tanyain, nggak aku tebak." },
  { t: "Halamannya banyak banget, sanggup?", singkat: "Bisa.", j: "Tapi waktunya kita sepakatin dulu. Mending jujur di awal daripada telat di akhir." },
  { t: "Filenya aman?", singkat: "Aman.", j: "Cuma aku pakai buat ngerjain pesanan kamu, dan nggak aku bagiin ke siapa-siapa." },
];
