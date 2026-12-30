import { Logo } from "./logo";

/* Menyambung dengan bagian penutup, jadi latarnya sama. */
export function Kaki() {
  return (
    <footer id="kaki" className="relative border-t border-white/10 bg-tinta text-white">
      <div className="wadah flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-7">
        <Logo />
        <p className="text-white/75">Yang nulis kamu, yang ngetik aku.</p>
      </div>
    </footer>
  );
}
