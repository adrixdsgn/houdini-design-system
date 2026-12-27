"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { ToggleGroup } from "radix-ui"

import { cn } from "@/lib/utils"

const pillVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-[8px] border border-transparent font-bold whitespace-nowrap text-hds-text-tertiary outline-none focus-visible:ring-3 focus-visible:ring-hds-border-info data-[state=on]:border-hds-border-selected data-[state=on]:bg-hds-interactive-selected data-[state=on]:text-hds-text-primary disabled:cursor-not-allowed disabled:text-hds-interactive-disabled",
  {
    variants: {
      variant: { default: "", outline: "border-hds-border-tertiary" },
      size: {
        large: "h-9 px-3 text-sm",
        small: "h-[34px] px-3 text-xs",
        xsmall: "h-[26px] px-2 text-xs",
      },
    },
    defaultVariants: { variant: "default", size: "large" },
  }
)

type PillVariants = VariantProps<typeof pillVariants>
const PillsContext = React.createContext<PillVariants>({})

function Pills({
  className,
  variant,
  size,
  children,
  ...props
}: React.ComponentProps<typeof ToggleGroup.Root> & PillVariants) {
  return (
    <ToggleGroup.Root data-slot="pills" className={cn("flex flex-wrap gap-2", className)} {...props}>
      <PillsContext.Provider value={{ variant, size }}>{children}</PillsContext.Provider>
    </ToggleGroup.Root>
  )
}

function PillsItem({ className, ...props }: React.ComponentProps<typeof ToggleGroup.Item>) {
  const { variant, size } = React.useContext(PillsContext)
  return <ToggleGroup.Item data-slot="pills-item" className={cn(pillVariants({ variant, size }), className)} {...props} />
}

export { Pills, PillsItem, pillVariants }
