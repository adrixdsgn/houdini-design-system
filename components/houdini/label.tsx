import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const labelVariants = cva("inline-flex h-4 items-center gap-0.5 rounded-[4px] px-1 text-[10px] leading-4 whitespace-nowrap [&_svg]:size-2.5", {
  variants: {
    variant: {
      neutral: "bg-hds-surface-secondary text-hds-text-secondary",
      "neutral-subdued": "bg-hds-surface-secondary text-hds-text-subdued",
      green: "bg-hds-decorative-green-variant text-hds-decorative-green",
      red: "bg-hds-decorative-red-variant text-hds-decorative-red",
      "red-variant": "bg-hds-decorative-red text-hds-neutral-0",
      yellow: "bg-hds-text-warning text-hds-neutral-0",
      "yellow-subdued": "bg-hds-decorative-yellow-variant text-hds-decorative-yellow",
      "yellow-variant": "bg-hds-status-warning text-hds-neutral-10",
      blue: "bg-hds-interactive-pressed text-hds-neutral-0",
      "ajaib-blue": "bg-hds-interactive-enabled text-hds-neutral-0",
      "ajaib-blue-subdued": "bg-hds-decorative-blue-variant text-hds-decorative-blue",
      "ajaib-kripto-subdued": "bg-hds-decorative-purple-variant text-hds-purple-4",
      "slate-gray": "bg-hds-interactive-prime-enabled text-hds-neutral-0",
    },
    bold: { true: "font-bold", false: "font-normal" },
  },
  defaultVariants: { variant: "neutral", bold: true },
})

function Label({ className, variant, bold, ...props }: React.ComponentProps<"span"> & VariantProps<typeof labelVariants>) {
  return <span data-slot="label" className={cn(labelVariants({ variant, bold }), className)} {...props} />
}

export { Label, labelVariants }
