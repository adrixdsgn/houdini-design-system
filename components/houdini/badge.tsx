import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Lock, Zap } from "lucide-react"

import { cn } from "@/lib/utils"

const badgeVariants = cva("inline-flex shrink-0 items-center rounded-[4px] font-bold whitespace-nowrap text-hds-neutral-0 [&_svg]:shrink-0", {
  variants: {
    variant: {
      /** Notasi */
      notation: "size-[18px] justify-center bg-hds-status-warning text-xs",
      /** Label_Counter */
      counter: "h-5 min-w-[19px] justify-center rounded-full bg-hds-interactive-selected px-1.5 text-xs text-hds-interactive-hover",
      /** Hadiah */
      reward: "h-[18px] bg-hds-interactive-enabled px-1 text-xs",
      /** Order_Badge */
      buy: "h-6 rounded-[12px] bg-hds-decorative-blue-variant px-2 text-xs text-hds-decorative-blue",
      sell: "h-6 rounded-[12px] bg-hds-decorative-red-variant px-2 text-xs text-hds-market-red",
      /** Pocket+ */
      pocket: "h-[22px] gap-1 bg-hds-ajaib-blue-6 px-1 text-xs [&_svg]:size-[18px]",
      /** Campaign */
      campaign: "h-[18px] bg-hds-yellow-6 px-1 text-xs",
      "campaign-small": "h-4 bg-hds-yellow-6 px-1 text-[10px]",
      /** Badge/BuyingPower */
      margin: "h-5 bg-hds-brand-ajaib-prime px-1 text-[10px] font-normal [&_svg]:size-4",
      cash: "h-5 bg-hds-ajaib-blue-5 px-1 text-[10px] font-normal [&_svg]:size-4",
      "cash-limit": "h-5 gap-0.5 bg-hds-yellow-6 px-1 text-[10px] font-normal [&_svg]:size-4",
      "asset-limit": "h-5 gap-0.5 bg-hds-regal-blue-6 px-1 text-[10px] font-normal [&_svg]:size-4",
      /** Asset_Badge */
      asset: "h-5 gap-0.5 bg-hds-status-warning px-1 text-[10px] text-hds-neutral-10 [&_svg]:size-4",
    },
  },
  defaultVariants: { variant: "reward" },
})

function Badge({ className, variant, ...props }: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />
}

/** "Multiplier": leverage indicator for day trading (DT) or margin. */
function MultiplierBadge({
  className,
  type = "dt",
  size = "large",
  children,
  ...props
}: React.ComponentProps<"span"> & { type?: "dt" | "margin"; size?: "large" | "small" }) {
  return (
    <span
      data-slot="multiplier-badge"
      className={cn(
        "inline-flex shrink-0 items-center rounded-[4px] font-bold text-hds-neutral-0",
        type === "dt" ? "bg-hds-yellow-6" : "bg-hds-brand-ajaib-prime",
        size === "large" ? "h-[18px] pr-1 pl-0.5 text-xs" : "h-4 pr-0.5 text-[10px]",
        className
      )}
      {...props}
    >
      <Zap className="size-3 fill-current" aria-hidden />
      {children}
    </span>
  )
}

function PrimeBadge({ className, locked, ...props }: React.ComponentProps<"span"> & { locked?: boolean }) {
  return (
    <span
      data-slot="prime-badge"
      className={cn(
        "inline-flex h-5 items-center gap-1 rounded-[12px] bg-hds-brand-ajaib-prime bg-linear-to-r from-white/20 to-transparent px-2 text-xs leading-none font-bold text-hds-neutral-0 italic shadow-hds-bottom-low",
        className
      )}
      {...props}
    >
      {locked && <Lock className="size-4" aria-label="Locked" />}
      prime
    </span>
  )
}

export { Badge, MultiplierBadge, PrimeBadge, badgeVariants }
