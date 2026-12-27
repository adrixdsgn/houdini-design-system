import * as React from "react"
import { ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"

type TopAreaProps = React.ComponentProps<"div"> & {
  /** A TopBar */
  bar: React.ReactNode
  /** An AssetIdentifier */
  identifier: React.ReactNode
  price: React.ReactNode
  change?: React.ReactNode
  labels?: React.ReactNode
  /** Usually a TopAreaOverview */
  overview?: React.ReactNode
  /** Usually a TabsList */
  tabs?: React.ReactNode
}

/** Header of an asset detail screen (Stock, MF, Bond and Coin). */
function TopArea({ className, bar, identifier, price, change, labels, overview, tabs, ...props }: TopAreaProps) {
  return (
    <div data-slot="top-area" className={cn("w-full max-w-[360px] bg-hds-background-primary text-hds-text-primary", className)} {...props}>
      {bar}
      <div className="flex flex-col gap-1 px-4 py-3">
        <div className="flex items-start gap-2">
          <div className="min-w-0 flex-1">{identifier}</div>
          <div className="flex flex-col items-end gap-0.5">
            <span className="type-body-14-bold">{price}</span>
            {change}
          </div>
        </div>
        {labels && <div className="flex gap-0.5 pl-12">{labels}</div>}
      </div>
      {overview && <div className="px-4 pb-3">{overview}</div>}
      {tabs && <div className="border-b border-hds-border-secondary px-4">{tabs}</div>}
    </div>
  )
}

/** The collapsed Open / High / Low / Close strip. */
function TopAreaOverview({ className, items, ...props }: React.ComponentProps<"button"> & { items: [label: string, value: string][] }) {
  return (
    <button
      type="button"
      data-slot="top-area-overview"
      className={cn(
        "flex h-8 w-full cursor-pointer items-center gap-1 rounded-[12px] bg-hds-surface-secondary px-3 text-hds-text-tertiary",
        className
      )}
      {...props}
    >
      <span className="flex min-w-0 flex-1 gap-5 overflow-hidden whitespace-nowrap">
        {items.map(([label, value]) => (
          <span key={label} className="type-metadata-12-regular flex gap-1">
            <b>{label}:</b>
            {value}
          </span>
        ))}
      </span>
      <ChevronDown className="size-6 shrink-0" />
    </button>
  )
}

export { TopArea, TopAreaOverview }
