"use client";

import * as React from "react";
import { Slider as SliderPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

function Slider({ className, "aria-label": label, ...props }: React.ComponentProps<typeof SliderPrimitive.Root>) {
  return (
    <SliderPrimitive.Root
      data-slot="slider"
      className={cn("relative flex h-11 w-full touch-pan-y items-center select-none", className)}
      {...props}
    >
      <SliderPrimitive.Track className="relative h-2.5 w-full grow overflow-hidden rounded-full bg-muted">
        <SliderPrimitive.Range className="absolute h-full rounded-full bg-gradient-to-r from-[#ffb9c6] to-primary" />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb
        aria-label={label}
        className="block size-8 cursor-grab rounded-full border-[3px] border-white bg-primary shadow-[0_4px_14px_rgb(160_30_65/.35)] transition-transform outline-none hover:scale-110 focus-visible:ring-[3px] focus-visible:ring-ring/60 active:scale-110 active:cursor-grabbing"
      />
    </SliderPrimitive.Root>
  );
}

export { Slider };
