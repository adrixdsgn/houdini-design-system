import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { CircleX, Info, TriangleAlert, X } from "lucide-react"

import { cn } from "@/lib/utils"

const tickerVariants = cva("type-metadata-12-bold flex min-h-[52px] w-full items-start gap-3 px-4 py-2", {
  variants: {
    variant: {
      blue: "bg-hds-surface-info text-hds-text-info",
      yellow: "bg-hds-surface-warning text-hds-text-warning",
      red: "bg-hds-surface-critical text-hds-text-critical",
      neutral: "bg-hds-surface-secondary text-hds-text-tertiary",
    },
  },
  defaultVariants: { variant: "blue" },
})

const ICONS = { blue: Info, yellow: TriangleAlert, red: CircleX, neutral: Info }

type AssetTickerProps = React.ComponentProps<"div"> &
  VariantProps<typeof tickerVariants> & {
    action?: React.ReactNode
    onClose?: () => void
    showIcon?: boolean
  }

/** Sticky information, e.g. right above a docked button. */
function AssetTicker({ className, variant, action, onClose, showIcon = true, children, ...props }: AssetTickerProps) {
  const Icon = ICONS[variant ?? "blue"]
  return (
    <div data-slot="asset-ticker" className={cn(tickerVariants({ variant }), className)} {...props}>
      {showIcon && <Icon className="size-4 shrink-0" />}
      <span className="flex-1">{children}</span>
      {action && <span className="text-hds-interactive-enabled">{action}</span>}
      {onClose && (
        <button type="button" onClick={onClose} aria-label="Close" className="cursor-pointer">
          <X className="size-4" />
        </button>
      )}
    </div>
  )
}

export { AssetTicker, tickerVariants }
