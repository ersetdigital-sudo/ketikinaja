"use client";

import { useRef, useState } from "react";
import NumberFlow from "@number-flow/react";
import { Check, ChevronDown, Copy, MessageCircle, Minus, Plus } from "lucide-react";
import { Collapsible } from "radix-ui";

import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { layanan, situs, type IdLayanan } from "@/config/situs";
import { buatPesan, cariLayanan, rupiah, tautanWa, waSiap } from "@/lib/pesan";
import { cn } from "@/lib/utils";

import { usePilihan } from "./pilihan";

const batas = (n: number) => Math.max(1, Math.min(999, Math.round(n) || 1));

const tombolBulat = "grid size-11 cursor-pointer place-items-center rounded-full bg-foreground text-background transition-transform outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60 active:scale-90";
const tombolTeks = "flex h-11 cursor-pointer items-center gap-1.5 rounded-lg px-2 text-[15px] font-semibold outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60";

/* Kertas di belakang nota. Muncul satu-satu begitu jumlahnya sampai "mulai". */
const tumpukan = [
  { mulai: 35, gaya: "bg-krem rotate-[5deg] translate-x-2" },
  { mulai: 20, gaya: "bg-[#ffc9d2] -rotate-[4.5deg] -translate-x-1" },
  { mulai: 10, gaya: "bg-krem rotate-[3deg] translate-y-1" },
  { mulai: 5, gaya: "bg-[#ffc9d2] -rotate-[2.5deg]" },
  { mulai: 2, gaya: "bg-krem rotate-[1.5deg]" },
];

export function Hitung() {
  const { pilih, setPilih } = usePilihan();
  const [jumlah, setJumlah] = useState(5);
  const [catatan, setCatatan] = useState("");
  const [info, setInfo] = useState("");
  const [buka, setBuka] = useState(false);
  const isi = useRef<HTMLParagraphElement>(null);

  const l = cariLayanan(pilih);
  const pesan = buatPesan(pilih, jumlah, catatan);
  const waktu = l.waktu && jumlah <= 20 ? l.waktu : "Disepakati di chat";
  const ajakan = !waSiap ? "Salin pesannya" : l.harga ? "Kirim ke WhatsApp" : "Kirim dan tanya harganya";

  const salin = async () => {
    try {
      await navigator.clipboard.writeText(pesan);
      setInfo("Pesannya udah tersalin.");
    } catch {
      setBuka(true);
      setInfo("Teksnya udah aku blok, tinggal kamu salin.");
      requestAnimationFrame(() => isi.current && getSelection()?.selectAllChildren(isi.current));
    }
  };

  return (
    <section id="hitung" className="wadah jangkar pt-28 md:pt-40">
      <h2 className="judul muncul">Punyamu jadi berapa?</h2>

      <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-2 lg:gap-14">
        <form className="flex min-w-0 flex-col gap-9" onSubmit={(e) => e.preventDefault()}>
          <ToggleGroup type="single" value={pilih} aria-label="Pilih layanan" className="flex-col flex-nowrap gap-1" onValueChange={(v: string) => v && setPilih(v as IdLayanan)}>
            {layanan.map((x) => (
              <ToggleGroupItem
                key={x.id}
                value={x.id}
                className="group/baris h-auto w-full gap-4 rounded-[1.5rem] border-0 bg-transparent p-2.5 pr-5 text-left text-lg font-bold hover:bg-krem/60 data-[state=on]:bg-krem data-[state=on]:text-foreground data-[state=on]:shadow-none [&_svg]:size-[22px] data-[state=on]:[&_svg]:text-white"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-krem transition-colors duration-200 group-data-[state=on]/baris:bg-primary">
                  <x.ikon />
                </span>
                {x.nama}
                <span className="ml-auto text-right text-[15px] font-semibold whitespace-nowrap text-muted-foreground tabular-nums group-data-[state=on]/baris:text-foreground">{x.harga ? rupiah(x.harga) : "Tanya dulu"}</span>
              </ToggleGroupItem>
            ))}
          </ToggleGroup>

          <div>
            <div className="mb-2 flex items-center justify-between gap-4">
              <label htmlFor="jumlah" className="text-lg font-bold">
                Berapa {l.satuan}?
              </label>
              <div className="flex items-center gap-1">
                <button type="button" aria-label="Kurangi" onClick={() => setJumlah((n) => batas(n - 1))} className={tombolBulat}>
                  <Minus className="size-[18px]" />
                </button>
                <input
                  id="jumlah"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={999}
                  value={jumlah}
                  onChange={(e) => setJumlah(batas(e.target.valueAsNumber))}
                  className="h-11 w-20 [appearance:textfield] rounded-xl bg-transparent text-center text-[2rem] font-extrabold tracking-[-0.04em] tabular-nums outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60 [&::-webkit-inner-spin-button]:appearance-none"
                />
                <button type="button" aria-label="Tambah" onClick={() => setJumlah((n) => batas(n + 1))} className={tombolBulat}>
                  <Plus className="size-[18px]" />
                </button>
              </div>
            </div>
            <Slider aria-label={`Jumlah ${l.satuan}`} min={1} max={50} value={[Math.min(jumlah, 50)]} onValueChange={([n]) => setJumlah(n)} />
          </div>

          <div>
            <label htmlFor="catatan" className="mb-3 block text-lg font-bold">
              Ada catatan? <span className="text-base font-normal text-muted-foreground">(boleh kosong)</span>
            </label>
            <textarea
              id="catatan"
              rows={2}
              maxLength={400}
              value={catatan}
              onChange={(e) => setCatatan(e.target.value)}
              placeholder="Misalnya: Times New Roman 12, spasi 1,5"
              className="block w-full resize-y rounded-[1.5rem] bg-muted px-5 py-4 text-base outline-none placeholder:text-muted-foreground focus-visible:ring-[3px] focus-visible:ring-ring/60"
            />
          </div>
        </form>

        <div className="flex min-w-0 flex-col justify-between gap-10 overflow-hidden rounded-[2rem] bg-pink-muda px-6 pt-10 pb-6 md:rounded-[2.75rem] md:px-12 md:pt-14 md:pb-10">
          <div className="relative mx-auto w-full max-w-[27rem]">
            {tumpukan.map((k) => (
              <span
                key={k.mulai}
                aria-hidden="true"
                className={cn("absolute inset-0 rounded-lg shadow-[0_2px_10px_rgb(110_15_45/.22)] duration-300 ease-out motion-safe:transition-all", jumlah >= k.mulai ? k.gaya : "translate-y-6 opacity-0")}
              />
            ))}
            <div className="@container relative rounded-lg bg-white p-6 shadow-[0_2px_10px_rgb(110_15_45/.22)] md:p-8">
              <p className="text-[26px] leading-tight font-extrabold tracking-[-0.03em]">{l.nama}</p>
              <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2.5 [&_dd]:text-right [&_dd]:font-semibold [&_dt]:text-muted-foreground">
                <dt>Jumlah</dt>
                <dd className="tabular-nums">
                  {jumlah} {l.satuan}
                </dd>
                {l.harga && (
                  <>
                    <dt>Per {l.satuan}</dt>
                    <dd className="tabular-nums">{rupiah(l.harga)}</dd>
                  </>
                )}
                <dt>Jadi</dt>
                <dd>{waktu}</dd>
              </dl>
              {catatan.trim() && <p className="mt-5 line-clamp-3 font-tangan text-2xl leading-7 font-semibold [overflow-wrap:anywhere] text-[#8f2443]">{catatan}</p>}
              <div className="mt-6 border-t-2 border-foreground pt-5" aria-live="polite">
                <p className="font-semibold">{l.harga ? "Kira-kira" : "Harganya"}</p>
                <div className="text-[clamp(2.3rem,16cqw,4.25rem)] leading-none font-extrabold tracking-[-0.05em]">
                  {l.harga ? <NumberFlow value={l.harga * jumlah} locales="id-ID" prefix="Rp" willChange /> : <span className="block py-[0.12em]">Tanya dulu</span>}
                </div>
              </div>
            </div>
          </div>

          <div>
            {waSiap ? (
              <Button asChild size="lg" className="w-full px-4">
                <a href={tautanWa(pesan)} target="_blank" rel="noopener">
                  <MessageCircle className="size-5" /> {ajakan}
                </a>
              </Button>
            ) : (
              <Button size="lg" className="w-full px-4" onClick={salin}>
                {info.includes("tersalin") ? <Check className="size-5" /> : <Copy className="size-5" />} {ajakan}
              </Button>
            )}
            <p role="status" className="mt-3.5 text-center text-[15px] font-medium">
              {info || (!waSiap && situs.draf ? "Nomor WhatsApp belum diisi, jadi pesannya disalin dulu." : "Kirim chat belum berarti jadi pesan.")}
            </p>

            <Collapsible.Root open={buka} onOpenChange={setBuka} className="mt-1">
              <div className="flex items-center justify-center gap-6">
                <Collapsible.Trigger className={cn(tombolTeks, "group")}>
                  Lihat isi pesannya <ChevronDown className="size-4 transition-transform duration-300 group-data-[state=open]:rotate-180" />
                </Collapsible.Trigger>
                {waSiap && (
                  <button type="button" onClick={salin} className={tombolTeks}>
                    Salin <Copy className="size-4" />
                  </button>
                )}
              </div>
              <Collapsible.Content className="overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down">
                <p ref={isi} className="mt-2 rounded-[1.6rem] rounded-br-md bg-white p-5 text-[15px] whitespace-pre-wrap [overflow-wrap:anywhere]">
                  {pesan}
                </p>
              </Collapsible.Content>
            </Collapsible.Root>
          </div>
        </div>
      </div>
    </section>
  );
}
