import { Logo } from "./logo";

export function Kaki() {
  return (
    <footer id="kaki" className="wadah flex flex-wrap items-center justify-between gap-4 py-10">
      <Logo />
      <p className="text-muted-foreground">Yang nulis kamu, yang ngetik aku.</p>
    </footer>
  );
}
