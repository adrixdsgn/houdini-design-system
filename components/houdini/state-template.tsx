import * as React from "react"

import { cn } from "@/lib/utils"

/** Full-screen state: top bar, then the content centred in the remaining space. */
function StatePage({ className, bar, children, ...props }: React.ComponentProps<"div"> & { bar?: React.ReactNode }) {
  return (
    <div data-slot="state-page" className={cn("flex h-[800px] w-full max-w-[360px] flex-col bg-hds-background-primary", className)} {...props}>
      {bar}
      <div className="flex flex-1 flex-col items-center justify-center p-4">{children}</div>
    </div>
  )
}

/** Success, error and maintenance sheets: an EmptyState above a docked button. */
function StateSheet({ className, action, children, ...props }: React.ComponentProps<"div"> & { action?: React.ReactNode }) {
  return (
    <div
      data-slot="state-sheet"
      className={cn("w-full max-w-[360px] overflow-hidden rounded-t-[16px] bg-hds-surface-primary pt-2", className)}
      {...props}
    >
      <div className="flex justify-center py-4">{children}</div>
      {action && <div className="flex flex-col p-4 [&>*]:w-full">{action}</div>}
    </div>
  )
}

export { StatePage, StateSheet }
