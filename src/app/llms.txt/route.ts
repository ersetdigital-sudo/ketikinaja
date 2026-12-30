import { layanan, situs } from "@/config/situs";
import { nomorWa, rupiah, waSiap } from "@/lib/pesan";
import { semuaTanya } from "@/lib/tanya";

export const dynamic = "force-static";

/** Ringkasan situs untuk alat AI, isinya dari situs.ts. */
export function GET() {
  const isi = [
    `# ${situs.nama}`,
    `> ${situs.deskripsi}`,
    "## Layanan dan harga",
    layanan.map((l) => `- ${l.nama}: ${l.ket} ${l.harga ? `${rupiah(l.harga)} per ${l.satuan}${l.waktu && `, jadi ${l.waktu}`}` : "Harga disepakati di chat"}.`).join("\n"),
    "## Tanya jawab",
    semuaTanya.map((q) => `### ${q.t}\n\n${q.j}`).join("\n\n"),
    "## Tautan",
    [`- [Situs](${situs.url}/)`, ...(waSiap ? [`- [Pesan lewat WhatsApp](https://wa.me/${nomorWa})`] : [])].join("\n"),
  ];
  return new Response(isi.join("\n\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
