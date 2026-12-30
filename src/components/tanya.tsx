import { tanyaJawab } from "@/config/situs";
import { tanyaPraktis } from "@/lib/tanya";
import { cn } from "@/lib/utils";

/* Contoh kata yang meragukan: ditanya balik, bukan ditebak. */
function Ragu() {
  return (
    <div aria-hidden="true" className="flex w-fit flex-col items-start lg:absolute lg:top-1/2 lg:right-12 lg:-translate-y-1/2">
      <p className="font-tangan text-[2.3rem] leading-none font-semibold whitespace-nowrap text-[#8f2443] lg:text-[2.9rem]">
        rapat jam <span className="relative inline-block px-3">1<span className="absolute -inset-x-0.5 -inset-y-1.5 -rotate-6 rounded-[50%] border-[3px] border-primary" /></span> siang
      </p>
      <p className="mt-5 self-end rounded-[1.4rem] rounded-tr-md bg-foreground px-5 py-3 text-lg font-semibold text-background">Ini 1 atau 7?</p>
    </div>
  );
}

/* Lembaran yang berjejer sampai keluar kartu. */
function Lembaran() {
  return (
    <div aria-hidden="true" className="-mr-6 flex h-36 overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:mr-0 lg:h-auto lg:w-[46%] lg:items-center">
      {Array.from({ length: 16 }, (_, i) => (
        <span key={i} className="-mr-14 flex h-36 w-26 shrink-0 flex-col gap-2 overflow-hidden rounded-md border border-[#f3c3cb] bg-white p-3 lg:-mr-24 lg:h-48 lg:w-38 lg:gap-3 lg:p-4">
          <span className="h-2 w-3/5 shrink-0 rounded-full bg-primary lg:h-3" />
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <span key={n} className="h-1.5 shrink-0 rounded-full bg-[#f3dcd9] lg:h-2" />
          ))}
        </span>
      ))}
    </div>
  );
}

/* Urutannya mengikuti tanyaJawab. */
const petak = [
  { gaya: "bg-pink-tua text-white lg:col-span-2" },
  { gaya: "bg-krem lg:col-span-4", Gambar: Ragu },
  { gaya: "bg-pink-muda lg:col-span-4", Gambar: Lembaran },
  { gaya: "bg-foreground text-background lg:col-span-2", singkat: "text-[#ffb9c6]" },
];

export function Tanya() {
  return (
    <section id="tanya" className="wadah jangkar pt-28 md:pt-40">
      <h2 className="judul muncul">Biar nggak ragu</h2>
      <div className="mt-10 grid gap-3 md:mt-14 lg:grid-cols-6 lg:gap-4">
        {tanyaJawab.map((q, i) => {
          const { gaya, singkat, Gambar } = petak[i % petak.length];
          return (
            <article key={q.t} className={cn("relative flex flex-col justify-between gap-8 overflow-hidden rounded-[2rem] p-6 lg:min-h-[17rem] lg:rounded-[2.75rem] lg:p-8", gaya)}>
              <h3 className="relative max-w-[22ch] text-lg leading-snug font-bold lg:text-xl">{q.t}</h3>
              {Gambar && <Gambar />}
              <div className="relative">
                <p className={cn("text-[2.5rem] leading-none font-extrabold tracking-[-0.045em] lg:text-[3.25rem]", singkat)}>{q.singkat}</p>
                <p className="mt-4 max-w-[30ch] text-[17px] leading-snug font-medium">{q.j}</p>
              </div>
            </article>
          );
        })}
      </div>
      <div className="mt-10 grid gap-x-16 gap-y-8 md:mt-12 md:grid-cols-2">
        {tanyaPraktis.map((q) => (
          <article key={q.t}>
            <h3 className="text-xl leading-snug font-extrabold tracking-[-0.02em]">{q.t}</h3>
            <p className="mt-2 max-w-[58ch] leading-relaxed text-muted-foreground">{q.j}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
