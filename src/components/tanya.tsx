import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { tanyaJawab } from "@/config/situs";

export function Tanya() {
  return (
    <section id="tanya" className="wadah jangkar grid gap-8 pt-28 md:grid-cols-[1fr_1.7fr] md:gap-16 md:pt-40">
      <h2 className="judul muncul md:sticky md:top-32 md:self-start">Biar nggak ragu</h2>
      <Accordion type="single" collapsible defaultValue="0">
        {tanyaJawab.map((q, i) => (
          <AccordionItem key={q.t} value={String(i)}>
            <AccordionTrigger>{q.t}</AccordionTrigger>
            <AccordionContent className="md:text-lg">{q.j}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
