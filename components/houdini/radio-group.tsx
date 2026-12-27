"use client"

import * as React from "react"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function RadioGroup({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return <RadioGroupPrimitive.Root data-slot="radio-group" className={cn("flex flex-col gap-3", className)} {...props} />
}

function RadioGroupItem({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        "m-0.5 grid size-5 shrink-0 cursor-pointer place-content-center rounded-full border-2 border-hds-interactive-disabled outline-none focus-visible:ring-3 focus-visible:ring-hds-border-info data-[state=checked]:border-hds-interactive-enabled disabled:cursor-not-allowed disabled:border-hds-interactive-disabled-subdued",
        className
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator className="block size-2.5 rounded-full bg-hds-interactive-enabled in-disabled:bg-hds-interactive-disabled-subdued" />
    </RadioGroupPrimitive.Item>
  )
}

export { RadioGroup, RadioGroupItem }
