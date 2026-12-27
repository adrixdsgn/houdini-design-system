import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { CircleX, Info, TriangleAlert, X } from "lucide-react"

import { cn } from "@/lib/utils"

const informationBoxVariants = cva("flex w-full max-w-[328px] gap-2 rounded-[12px] border p-3", {
  variants: {
    variant: {
      neutral: "border-hds-border-tertiary bg-hds-surface-primary text-hds-text-tertiary",
      info: "border-hds-border-info bg-hds-surface-info text-hds-text-info",
      warning: "border-hds-border-warning bg-hds-surface-warning text-hds-text-warning",
      error: "border-hds-border-critical bg-hds-surface-critical text-hds-text-critical",
    },
  },
  defaultVariants: { variant: "neutral" },
})

const ICONS = { neutral: Info, info: Info, warning: TriangleAlert, error: CircleX }

type InformationBoxProps = Omit<React.ComponentProps<"div">, "title"> &
  VariantProps<typeof informationBoxVariants> & {
    title?: React.ReactNode
    action?: React.ReactNode
    onClose?: () => void
    icon?: React.ReactNode
  }

function InformationBox({ className, variant, title, action, onClose, icon, children, ...props }: InformationBoxProps) {
  const Icon = ICONS[variant ?? "neutral"]
  return (
    <div data-slot="information-box" role={variant === "error" ? "alert" : "note"} className={cn(informationBoxVariants({ variant }), className)} {...props}>
      {icon ?? <Icon className="size-5 shrink-0" />}
      <div className="min-w-0 flex-1">
        {title && <p className="type-body-14-bold">{title}</p>}
        {children && <div className="type-metadata-12-regular mt-1">{children}</div>}
        {action && <div className="type-metadata-12-bold mt-3 text-hds-interactive-enabled">{action}</div>}
      </div>
      {onClose && (
        <button type="button" onClick={onClose} aria-label="Close" className="h-fit cursor-pointer">
          <X className="size-4" />
        </button>
      )}
    </div>
  )
}

export { InformationBox, informationBoxVariants }
