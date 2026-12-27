"use client"

import * as React from "react"
import { Check, Minus } from "lucide-react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function Checkbox({ className, ...props }: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "group peer grid size-[18px] shrink-0 cursor-pointer place-content-center rounded-[2px] border-2 border-hds-interactive-disabled text-hds-neutral-0 outline-none focus-visible:ring-3 focus-visible:ring-hds-border-info data-[state=checked]:border-hds-interactive-enabled data-[state=checked]:bg-hds-interactive-enabled data-[state=indeterminate]:border-hds-interactive-enabled data-[state=indeterminate]:bg-hds-interactive-enabled disabled:cursor-not-allowed disabled:border-hds-interactive-disabled-subdued disabled:data-[state=checked]:bg-hds-interactive-disabled-subdued disabled:data-[state=indeterminate]:bg-hds-interactive-disabled-subdued",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator>
        <Check className="size-3.5 group-data-[state=indeterminate]:hidden" strokeWidth={3.5} />
        <Minus className="hidden size-3.5 group-data-[state=indeterminate]:block" strokeWidth={3.5} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
