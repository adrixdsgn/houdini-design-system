import * as React from "react"

import { cn } from "@/lib/utils"

type DockedButtonProps = React.ComponentProps<"div"> & {
  /** "1 Button" and "2 Buttons Side By Side" use row; "2 Buttons Stacked" uses stacked. */
  layout?: "row" | "stacked"
  shadow?: boolean
}

/** Buttons pinned to the bottom of a screen or sheet. Pass Buttons as children. */
function DockedButton({ className, layout = "row", shadow = true, ...props }: DockedButtonProps) {
  return (
    <div
      data-slot="docked-button"
      className={cn(
        "flex w-full max-w-[360px] bg-hds-surface-primary p-4",
        layout === "row" ? "gap-3 [&>[data-slot=button]]:flex-1" : "flex-col gap-2 [&>[data-slot=button]]:w-full",
        shadow && "shadow-hds-top-low",
        className
      )}
      {...props}
    />
  )
}

/** Icon + caption shortcut used beside the Buy button on asset detail screens. */
function DockedAction({ className, icon, children, ...props }: React.ComponentProps<"button"> & { icon: React.ReactNode }) {
  return (
    <button
      type="button"
      data-slot="docked-action"
      className={cn(
        "type-metadata-12-regular flex w-14 shrink-0 cursor-pointer flex-col items-center gap-0.5 self-center text-hds-text-tertiary outline-none focus-visible:ring-3 focus-visible:ring-hds-border-info [&_svg]:size-6",
        className
      )}
      {...props}
    >
      {icon}
      {children}
    </button>
  )
}

export { DockedButton, DockedAction }
