import { situs } from "@/config/situs";

/* Menyambung dengan bagian penutup, jadi latarnya sama. */
export function Kaki() {
  return (
    <footer id="kaki" className="bg-primary max-md:pb-4">
      <div className="wadah flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-tinta/15 py-6 font-semibold">
        <p>{situs.nama}</p>
        <p>Yang nulis kamu, yang ngetik aku.</p>
      </div>
    </footer>
  );
}
