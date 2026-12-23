'use client'

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[4px] border-[3px] border-border font-sans text-sm font-bold leading-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-ring",
  {
    variants: {
      variant: {
        default:
          "brutal-press-sm bg-yellow text-accent-ink shadow-[4px_4px_0_var(--shadow-color)] hover:bg-[#ffe14d]",
        destructive:
          "brutal-press-sm bg-pink text-accent-ink shadow-[4px_4px_0_var(--shadow-color)] hover:bg-[#ff7ab9]",
        outline:
          "brutal-press-sm bg-card text-foreground shadow-[4px_4px_0_var(--shadow-color)] hover:bg-secondary",
        secondary:
          "brutal-press-sm bg-blue text-blue-ink shadow-[4px_4px_0_var(--shadow-color)] hover:bg-[#426aff]",
        ghost:
          "border-transparent shadow-none hover:border-border hover:bg-secondary",
        link: "border-transparent shadow-none text-foreground underline decoration-2 underline-offset-4 hover:bg-yellow hover:text-accent-ink hover:no-underline px-1",
        hero: "brutal-press bg-yellow text-accent-ink shadow-[6px_6px_0_var(--shadow-color)] hover:bg-[#ffe14d]",
        premium:
          "brutal-press bg-yellow text-accent-ink shadow-[6px_6px_0_var(--shadow-color)] hover:bg-[#ffe14d]",
        success:
          "brutal-press-sm bg-green text-accent-ink shadow-[4px_4px_0_var(--shadow-color)] hover:bg-[#4ee094]",
      },
      size: {
        default: "h-10 px-4 py-2 has-[>svg]:px-3",
        sm: "h-9 gap-1.5 px-3 text-xs has-[>svg]:px-2.5",
        lg: "h-11 px-6 text-base has-[>svg]:px-5",
        xl: "h-14 px-8 text-base sm:text-lg",
        icon: "size-10",
        "icon-sm": "size-9",
        "icon-lg": "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
