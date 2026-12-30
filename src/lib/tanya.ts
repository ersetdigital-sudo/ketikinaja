import { layanan, tanyaJawab } from "@/config/situs";

import { cariLayanan, rupiah } from "./pesan";

const berharga = layanan.flatMap((l) => (l.harga ? [`${l.nama.toLowerCase()} ${rupiah(l.harga)} per ${l.satuan}`] : []));
const tanyaDulu = layanan.flatMap((l) => (l.harga ? [] : [l.nama]));

/** Jawabannya diambil dari harga dan waktu di situs.ts, jadi selalu sama dengan kartu harga. */
export const tanyaPraktis = [
  {
    t: "Berapa harga jasa ketik per halaman?",
    j: `Harganya ${berharga.join(", ")}. ${tanyaDulu.join(" serta ")} harganya disepakati di chat, tergantung isinya.`,
  },
  {
    t: "Berapa lama ketikannya jadi?",
    j: `Ketik biasa jadi ${cariLayanan("biasa").waktu}, ketik kilat jadi ${cariLayanan("kilat").waktu}. Kalau lebih dari 20 halaman, waktunya disepakati dulu di chat.`,
  },
  {
    t: "Gimana cara pesan jasa ketik online di sini?",
    j: "Kirim foto catatan atau filenya lewat WhatsApp. Aku kasih tahu total harga dan kapan jadinya. Kalau kamu cocok, baru aku ketik.",
  },
  {
    t: "Hasilnya dalam bentuk file apa?",
    j: "Word dan PDF, dikirim lewat chat WhatsApp. Kalau yang kamu kirim tabel, bisa dijadiin Excel.",
  },
];

/** Semua tanya jawab yang tampil di halaman, untuk data terstruktur. */
export const semuaTanya = [...tanyaPraktis, ...tanyaJawab.map((q) => ({ t: q.t, j: `${q.singkat} ${q.j}` }))];
