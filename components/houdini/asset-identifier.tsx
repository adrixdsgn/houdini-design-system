import * as React from "react"

import { cn } from "@/lib/utils"

type AssetIdentifierProps = React.ComponentProps<"div"> & {
  code: React.ReactNode
  name: React.ReactNode
  /** Image or icon; falls back to the first letter of the code. */
  logo?: React.ReactNode
  /** "hasBadge" type */
  badges?: React.ReactNode
  logoSize?: "large" | "small"
}

function AssetIdentifier({ className, code, name, logo, badges, logoSize = "large", ...props }: AssetIdentifierProps) {
  return (
    <div data-slot="asset-identifier" className={cn("flex min-w-0 items-start gap-2", className)} {...props}>
      <span
        className={cn(
          "flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-hds-ajaib-blue-5 font-bold text-hds-neutral-0 [&_img]:size-full [&_img]:object-cover",
          logoSize === "large" ? "size-10 text-base" : "mt-1 size-8 text-sm"
        )}
        aria-hidden
      >
        {logo ?? (typeof code === "string" ? code.slice(0, 1) : null)}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <div className="flex min-w-0 items-center gap-1">
          <span className="type-body-14-bold truncate text-hds-text-primary">{code}</span>
          {badges}
        </div>
        <span className="type-metadata-12-regular truncate text-hds-text-tertiary">{name}</span>
      </div>
    </div>
  )
}

/** Price movement with its 12×8 triangle. */
function PriceChange({
  className,
  direction,
  children,
  ...props
}: React.ComponentProps<"span"> & { direction: "up" | "down" }) {
  return (
    <span
      data-slot="price-change"
      className={cn(
        "type-metadata-12-regular inline-flex items-center gap-0.5 whitespace-nowrap",
        direction === "up" ? "text-hds-market-green" : "text-hds-market-red",
        className
      )}
      {...props}
    >
      <svg viewBox="0 0 12 8" fill="currentColor" className={cn("h-2 w-3", direction === "down" && "rotate-180")} role="img" aria-label={direction}>
        <path d="M6 0l6 8H0z" />
      </svg>
      {children}
    </span>
  )
}

export { AssetIdentifier, PriceChange }
