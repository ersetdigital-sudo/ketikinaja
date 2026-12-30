import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/btn inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[background-color,color,box-shadow,transform] duration-200 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60 focus-visible:ring-offset-2 active:scale-[.98] disabled:pointer-events-none disabled:bg-muted disabled:text-muted-foreground disabled:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-foreground text-background hover:bg-foreground/88",
        // teks putih di atas pink hanya untuk ukuran lg (besar dan tebal), supaya tetap terbaca
        pink: "bg-primary text-primary-foreground shadow-[0_1px_0_rgb(255_255_255/.35)_inset,0_16px_30px_-12px_rgb(247_86_124/.75)] hover:brightness-[.96]",
        light: "bg-white text-foreground shadow-[0_16px_30px_-14px_rgb(120_20_50/.5)] hover:bg-krem",
        outline: "bg-white/70 text-foreground shadow-[0_0_0_1.5px_rgb(42_26_31/.16)_inset] hover:bg-white",
        ghost: "text-foreground hover:bg-foreground/5",
      },
      size: { default: "h-11 px-5 text-[15px]", sm: "h-10 px-4 text-sm", lg: "h-16 px-8 text-[19px] font-bold tracking-tight", icon: "size-11" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { Button, buttonVariants };
