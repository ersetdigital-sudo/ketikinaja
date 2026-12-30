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

import { usePilihan } from "./pilihan";

const batas = (n: number) => Math.max(1, Math.min(999, Math.round(n) || 1));

export function Hitung() {
  const { pilih, setPilih } = usePilihan();
  const [jumlah, setJumlah] = useState(5);
  const [catatan, setCatatan] = useState("");
  const [info, setInfo] = useState("");
  const [buka, setBuka] = useState(false);
  const isi = useRef<HTMLParagraphElement>(null);

  const l = cariLayanan(pilih);
  const pesan = buatPesan(pilih, jumlah, catatan);
  const rinci = !l.harga
    ? "Kirim filenya, nanti aku kasih harganya."
    : `${jumlah} ${l.satuan}. ${!l.waktu ? "Waktunya kita sepakatin di chat." : jumlah > 20 ? "Karena banyak, waktunya kita sepakatin di chat." : `Jadi ${l.waktu}.`}`;

  const ajakan = l.harga ? `Kirim, kira-kira ${rupiah(l.harga * jumlah)}` : "Kirim dan tanya harganya";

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
      <div className="muncul overflow-hidden rounded-[2.25rem] bg-white shadow-jendela md:grid md:grid-cols-[1.15fr_1fr] md:rounded-[3.25rem]">
        <form className="flex flex-col gap-8 p-6 md:gap-9 md:p-12" onSubmit={(e) => e.preventDefault()}>
          <h2 className="judul">Punyamu jadi berapa?</h2>

          <div>
            <p id="label-layanan" className="mb-3 font-bold">
              Butuh apa?
            </p>
            <ToggleGroup type="single" value={pilih} aria-labelledby="label-layanan" onValueChange={(v: string) => v && setPilih(v as IdLayanan)}>
              {layanan.map((x) => (
                <ToggleGroupItem key={x.id} value={x.id}>
                  <x.ikon /> {x.nama}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between gap-4">
              <label htmlFor="jumlah" className="font-bold">
                Berapa {l.satuan}?
              </label>
              <div className="flex items-center rounded-full bg-krem p-1">
                <button type="button" aria-label="Kurangi" onClick={() => setJumlah((n) => batas(n - 1))} className="grid size-11 cursor-pointer place-items-center rounded-full bg-white transition-transform outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60 active:scale-90">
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
                  className="h-11 w-16 [appearance:textfield] bg-transparent text-center text-xl font-extrabold tabular-nums outline-none focus-visible:underline [&::-webkit-inner-spin-button]:appearance-none"
                />
                <button type="button" aria-label="Tambah" onClick={() => setJumlah((n) => batas(n + 1))} className="grid size-11 cursor-pointer place-items-center rounded-full bg-white transition-transform outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60 active:scale-90">
                  <Plus className="size-[18px]" />
                </button>
              </div>
            </div>
            <Slider aria-label={`Jumlah ${l.satuan}`} min={1} max={50} value={[Math.min(jumlah, 50)]} onValueChange={([n]) => setJumlah(n)} />
          </div>

          <div>
            <label htmlFor="catatan" className="mb-3 block font-bold">
              Ada catatan? <span className="font-normal text-muted-foreground">(boleh kosong)</span>
            </label>
            <textarea
              id="catatan"
              rows={2}
              maxLength={400}
              value={catatan}
              onChange={(e) => setCatatan(e.target.value)}
              placeholder="Misalnya: Times New Roman 12, spasi 1,5"
              className="block w-full resize-y rounded-3xl bg-muted/70 px-5 py-4 text-base outline-none placeholder:text-muted-foreground focus-visible:ring-[3px] focus-visible:ring-ring/60"
            />
          </div>
        </form>

        <div className="flex flex-col bg-gradient-to-b from-krem via-[#ffdcda] to-[#fc97ac] p-6 md:p-12">
          <p className="font-bold">Kira-kira segini</p>
          <div className="mt-1 text-[clamp(3.4rem,15vw,5.25rem)] leading-none font-extrabold tracking-[-0.055em] md:text-[clamp(3rem,6.4vw,5.25rem)]" aria-live="polite">
            {l.harga ? <NumberFlow value={l.harga * jumlah} locales="id-ID" prefix="Rp" willChange /> : <span className="block py-[0.08em] text-[0.72em]">Tanya dulu</span>}
          </div>
          <p className="mt-2 text-lg">{rinci}</p>

          <div className="mt-10 md:mt-auto md:pt-10">
            {waSiap ? (
              <Button asChild size="lg" className="w-full px-4">
                <a href={tautanWa(pesan)} target="_blank" rel="noopener">
                  <MessageCircle className="size-5" /> {ajakan}
                </a>
              </Button>
            ) : (
              <Button size="lg" className="w-full px-4" onClick={salin}>
                <MessageCircle className="size-5" /> {ajakan}
              </Button>
            )}
            <p className="mt-3.5 text-center text-[15px]">
              {!waSiap && situs.draf ? "Nomor WhatsApp belum diisi, jadi pesannya disalin dulu." : "Masuk ke WhatsApp. Kirim chat belum berarti jadi pesan."}
            </p>

            <Collapsible.Root open={buka} onOpenChange={setBuka} className="mt-5 rounded-3xl bg-white/70 px-5 py-1.5">
              <div className="flex items-center justify-between gap-3">
                <Collapsible.Trigger className="group flex h-11 cursor-pointer items-center gap-1.5 rounded-lg text-[15px] font-semibold outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60">
                  Lihat isi pesannya <ChevronDown className="size-4 transition-transform duration-300 group-data-[state=open]:rotate-180" />
                </Collapsible.Trigger>
                <button type="button" onClick={salin} aria-label="Salin pesannya" className="-mr-2 grid size-11 cursor-pointer place-items-center rounded-full outline-none hover:bg-white focus-visible:ring-[3px] focus-visible:ring-ring/60">
                  {info.includes("tersalin") ? <Check className="size-[18px]" /> : <Copy className="size-[18px]" />}
                </button>
              </div>
              <Collapsible.Content className="overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down">
                <p ref={isi} className="pt-1 pb-3 text-[15px] whitespace-pre-wrap [overflow-wrap:anywhere]">
                  {pesan}
                </p>
              </Collapsible.Content>
            </Collapsible.Root>
            <p role="status" className="mt-2 text-center text-[15px] empty:hidden">
              {info}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
