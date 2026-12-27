import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { CircleCheck, CircleX, Info, TriangleAlert, X } from "lucide-react"

import { cn } from "@/lib/utils"

const alertVariants = cva(
  "flex min-h-11 w-full max-w-[328px] items-center gap-2 rounded-[12px] border bg-hds-surface-primary p-3 text-hds-text-primary",
  {
    variants: {
      state: {
        success: "border-hds-status-success [&>svg]:text-hds-status-success",
        warning: "border-hds-status-warning [&>svg]:text-hds-status-warning",
        error: "border-hds-status-error [&>svg]:text-hds-status-error",
        neutral: "border-hds-border-tertiary [&>svg]:text-hds-interactive-disabled",
      },
    },
    defaultVariants: { state: "neutral" },
  }
)

const ICONS = { success: CircleCheck, warning: TriangleAlert, error: CircleX, neutral: Info }

type AlertProps = React.ComponentProps<"div"> &
  VariantProps<typeof alertVariants> & {
    /** "Link Action" variant */
    action?: React.ReactNode
    /** "Close" variant */
    onClose?: () => void
  }

/** Transient feedback. Figma: shown near the bottom of the screen for about 5 seconds. */
function Alert({ className, state, action, onClose, children, ...props }: AlertProps) {
  const Icon = ICONS[state ?? "neutral"]
  return (
    <div data-slot="alert" role="status" className={cn(alertVariants({ state }), className)} {...props}>
      <Icon className="size-5 shrink-0" />
      <span className="type-metadata-12-regular flex-1">{children}</span>
      {action && <span className="type-metadata-12-bold text-hds-interactive-enabled">{action}</span>}
      {onClose && (
        <button type="button" onClick={onClose} aria-label="Close" className="cursor-pointer">
          <X className="size-4" />
        </button>
      )}
    </div>
  )
}

export { Alert, alertVariants }
