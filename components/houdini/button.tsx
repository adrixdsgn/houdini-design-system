import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[4px] border border-transparent font-bold whitespace-nowrap outline-none focus-visible:ring-3 focus-visible:ring-hds-border-info disabled:pointer-events-none disabled:border-transparent disabled:bg-hds-interactive-disabled-subdued disabled:text-hds-interactive-disabled [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        filled: "bg-hds-interactive-enabled text-hds-neutral-0 active:bg-hds-interactive-pressed",
        sell: "bg-hds-market-red text-hds-neutral-0 active:bg-hds-interactive-critical",
        outline: "border-hds-interactive-enabled bg-hds-background-primary text-hds-interactive-enabled active:bg-hds-interactive-selected",
        neutral: "border-hds-border-tertiary bg-hds-background-primary text-hds-text-tertiary active:bg-hds-interactive-selected",
        subtle: "border-hds-border-tertiary bg-hds-background-primary text-hds-text-primary active:bg-hds-interactive-selected",
        inverse: "bg-hds-neutral-0 text-hds-ajaib-blue-5 active:bg-hds-ajaib-blue-1",
        critical: "border-hds-interactive-critical bg-hds-background-primary text-hds-interactive-critical active:bg-hds-surface-critical",
      },
      size: {
        "48": "h-12 min-w-24 px-3 text-lg [&_svg]:size-6",
        "40": "h-10 min-w-24 px-3 text-base [&_svg]:size-5",
        "32": "h-8 min-w-24 px-3 text-sm [&_svg]:size-4",
        "icon-48": "size-12 [&_svg]:size-6",
        "icon-40": "size-10 [&_svg]:size-5",
        "icon-32": "size-8 [&_svg]:size-4",
      },
    },
    defaultVariants: { variant: "filled", size: "48" },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button"
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Button, buttonVariants }
