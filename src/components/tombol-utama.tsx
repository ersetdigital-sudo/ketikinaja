import { MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { kirimFoto } from "@/lib/pesan";
import { cn } from "@/lib/utils";

/** Ajakan utama: buka WhatsApp dan kirim foto catatannya. */
export function TombolUtama({ children, variant = "pink", className }: { children: string; variant?: "pink" | "light"; className?: string }) {
  return (
    <Button asChild size="lg" variant={variant} className={cn("justify-between gap-3 pr-3 pl-7 max-[350px]:justify-center max-[350px]:px-4", className)}>
      <a {...kirimFoto}>
        {children}
        <span className={cn("grid size-10 shrink-0 place-items-center rounded-full max-[350px]:hidden", variant === "pink" ? "bg-krem text-tinta" : "bg-primary text-white")}>
          <MessageCircle className="size-5 transition-transform duration-300 group-hover/btn:-rotate-12" />
        </span>
      </a>
    </Button>
  );
}
