import * as React from "react"

import { cn } from "@/lib/utils"

/** "Standart/List_Title" and "Watchlist/List_Title". */
function ListTitle({
  className,
  variant = "standard",
  children,
  trailing,
  ...props
}: React.ComponentProps<"div"> & { variant?: "standard" | "watchlist"; trailing?: React.ReactNode }) {
  return (
    <div
      data-slot="list-title"
      className={cn(
        "flex items-center justify-between gap-2",
        variant === "standard"
          ? "type-metadata-12-bold text-hds-text-tertiary [&_svg]:size-[18px]"
          : "type-metadata-12-extrabold border-b border-hds-surface-secondary py-1 text-hds-neutral-4",
        className
      )}
      {...props}
    >
      <span>{children}</span>
      {trailing && <span className="flex items-center gap-1">{trailing}</span>}
    </div>
  )
}

type ListItemProps = React.ComponentProps<"div"> & {
  /** Usually an AssetIdentifier */
  leading: React.ReactNode
  value?: React.ReactNode
  change?: React.ReactNode
  /** "Show Label Identifier": indented 48px to line up with the asset name */
  labels?: React.ReactNode
  /** Reveals the action on one side, as in the SwipeLeft / SwipeRight states */
  swipe?: "left" | "right"
  onBuy?: () => void
  onDelete?: () => void
}

function ListItem({ className, leading, value, change, labels, swipe, onBuy, onDelete, ...props }: ListItemProps) {
  return (
    <div data-slot="list-item" className={cn("relative w-full overflow-hidden border-b border-hds-surface-secondary", className)} {...props}>
      <div className={cn("py-3 transition-transform", swipe === "left" && "-translate-x-24", swipe === "right" && "translate-x-24")}>
        <div className="flex items-start gap-1">
          <div className="min-w-0 flex-1">{leading}</div>
          <div className="flex flex-col items-end gap-0.5">
            <span className="type-body-14-bold">{value}</span>
            {change}
          </div>
        </div>
        {labels && <div className="mt-1 flex gap-0.5 pl-12">{labels}</div>}
      </div>
      {swipe === "right" && (
        <button type="button" onClick={onBuy} className="type-body-14-bold absolute inset-y-0 left-0 w-20 cursor-pointer bg-hds-ajaib-blue-5 text-hds-neutral-0">
          Beli
        </button>
      )}
      {swipe === "left" && (
        // #F93A3A comes straight from Figma; no token has this value.
        <button type="button" onClick={onDelete} className="type-body-14-bold absolute inset-y-0 right-0 w-20 cursor-pointer bg-[#f93a3a] text-hds-neutral-0">
          Hapus
        </button>
      )}
    </div>
  )
}

function ListItemSkeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="list-item-skeleton" aria-hidden className={cn("flex w-full animate-pulse gap-2 border-b border-hds-surface-secondary py-3", className)} {...props}>
      <span className="size-10 rounded-full bg-hds-border-secondary" />
      <span className="flex flex-col gap-3">
        <span className="h-4 w-[69px] rounded-[4px] bg-hds-border-secondary" />
        <span className="h-3 w-[114px] rounded-[4px] bg-hds-border-secondary" />
      </span>
    </div>
  )
}

export { ListTitle, ListItem, ListItemSkeleton }
