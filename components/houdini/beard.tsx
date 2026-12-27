import * as React from "react"
import { ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"

type BeardProps = React.ComponentProps<"div"> & {
  /** "Bottom_Beard" hangs under a card, "Top_Beard" sits above it */
  placement?: "bottom" | "top"
  tone?: "yellow" | "blue"
  icon?: React.ReactNode
  chevron?: boolean
}

/** A 32px strip attached to a card edge. */
function Beard({ className, placement = "bottom", tone = "yellow", icon, chevron = true, children, ...props }: BeardProps) {
  return (
    <div
      data-slot="beard"
      className={cn(
        "type-metadata-12-bold flex h-8 w-full max-w-[328px] items-center gap-1 px-3 [&_svg]:shrink-0",
        placement === "bottom" ? "rounded-b-[12px]" : "rounded-t-[12px]",
        // Both fills stay the same in dark mode.
        tone === "yellow" ? "bg-hds-status-warning text-hds-neutral-10" : "bg-hds-ajaib-blue-5 text-hds-neutral-0",
        className
      )}
      {...props}
    >
      <span className="flex min-w-0 flex-1 items-center gap-1 [&_svg]:size-[18px]">
        {icon}
        <span className="truncate">{children}</span>
      </span>
      {chevron && <ChevronRight className="size-6" aria-hidden />}
    </div>
  )
}

export { Beard }
