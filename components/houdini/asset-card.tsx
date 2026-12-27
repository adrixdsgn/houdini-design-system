import * as React from "react"

import { cn } from "@/lib/utils"

type AssetCardProps = React.ComponentProps<"div"> & {
  logo?: React.ReactNode
  code: React.ReactNode
  name: React.ReactNode
  badge?: React.ReactNode
  labels?: React.ReactNode
  stats: { label: React.ReactNode; value: React.ReactNode }[]
  /** "Show Notifier": the strip tucked under the card */
  notifier?: React.ReactNode
  notifierIcon?: React.ReactNode
}

/** "Bond_AssetCard" / "MF_AssetCard". */
function AssetCard({ className, logo, code, name, badge, labels, stats, notifier, notifierIcon, ...props }: AssetCardProps) {
  return (
    <div data-slot="asset-card" className={cn("w-full max-w-[328px] text-left", className)} {...props}>
      <div className="relative z-10 flex flex-col gap-2 rounded-[12px] border border-hds-border-secondary bg-hds-surface-primary p-3">
        <div className="flex gap-2">
          <span className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-hds-ajaib-blue-5 text-hds-neutral-0 [&_svg]:size-6">
            {logo}
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center justify-between gap-3">
                <span className="type-body-14-bold truncate">{code}</span>
                {badge}
              </div>
              <span className="type-metadata-12-regular truncate text-hds-text-tertiary">{name}</span>
            </div>
            {labels && <div className="flex gap-0.5">{labels}</div>}
          </div>
        </div>
        <div className="h-px bg-hds-surface-secondary" />
        <dl className="grid auto-cols-fr grid-flow-col gap-2">
          {stats.map((stat, i) => (
            <div key={i} className={cn("min-w-0", i < stats.length - 1 && "border-r border-hds-surface-secondary pr-2")}>
              <dt className="type-metadata-10-regular truncate text-hds-text-tertiary">{stat.label}</dt>
              <dd className="type-metadata-12-bold truncate">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      {notifier && (
        <div className="type-metadata-12-regular -mt-3 flex items-center gap-1 rounded-b-[12px] bg-hds-decorative-yellow-variant px-3 pt-5 pb-2 text-hds-decorative-yellow [&_svg]:size-4 [&_svg]:shrink-0">
          {notifierIcon}
          <span className="truncate">{notifier}</span>
        </div>
      )}
    </div>
  )
}

export { AssetCard }
