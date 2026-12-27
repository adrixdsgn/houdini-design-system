import * as React from "react"

import { cn } from "@/lib/utils"

type CoachmarkProps = Omit<React.ComponentProps<"div">, "title"> & {
  title?: React.ReactNode
  /** e.g. "1/3" */
  indicator?: React.ReactNode
  action?: React.ReactNode
  pointer?: "top" | "bottom"
}

/** Presentational surface. Wrap in a Popover when it needs to anchor to an element. */
function Coachmark({ className, title, indicator, action, pointer = "bottom", children, ...props }: CoachmarkProps) {
  return (
    <div
      data-slot="coachmark"
      className={cn("relative w-full max-w-[328px] rounded-[8px] bg-hds-surface-primary p-4 text-hds-text-primary shadow-hds-bottom-mid dark:border dark:border-hds-border-secondary", className)}
      {...props}
    >
      {title && <p className="type-body-16-bold">{title}</p>}
      {children && <div className="type-metadata-12-regular mt-1 text-hds-text-tertiary">{children}</div>}
      {(indicator || action) && (
        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="type-metadata-12-regular text-hds-text-subdued">{indicator}</span>
          {action}
        </div>
      )}
      <span
        aria-hidden
        className={cn("absolute left-4 size-3 rotate-45 bg-hds-surface-primary", pointer === "bottom" ? "-bottom-1.5" : "-top-1.5")}
      />
    </div>
  )
}

export { Coachmark }
