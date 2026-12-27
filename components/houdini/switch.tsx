"use client"

import * as React from "react"
import { Switch as SwitchPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

/** Figma "Toggle Switch": 20px (36×20) and 16px (28×16). */
function Switch({ className, size = "20", ...props }: React.ComponentProps<typeof SwitchPrimitive.Root> & { size?: "20" | "16" }) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "group peer inline-flex shrink-0 cursor-pointer items-center rounded-full bg-hds-interactive-disabled-subdued outline-none focus-visible:ring-3 focus-visible:ring-hds-border-info data-[size=16]:h-4 data-[size=16]:w-7 data-[size=16]:px-0.5 data-[size=20]:h-5 data-[size=20]:w-9 data-[size=20]:px-[3px] data-[state=checked]:bg-hds-interactive-enabled disabled:cursor-not-allowed disabled:data-[state=checked]:bg-hds-interactive-disabled-subdued",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb className="block rounded-full bg-hds-neutral-0 transition-transform group-data-[size=16]:size-3 group-data-[size=20]:size-3.5 group-disabled:bg-hds-interactive-disabled group-data-[size=16]:data-[state=checked]:translate-x-3 group-data-[size=20]:data-[state=checked]:translate-x-4" />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
