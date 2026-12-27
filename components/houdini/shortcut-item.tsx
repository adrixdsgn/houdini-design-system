import * as React from "react"

import { cn } from "@/lib/utils"

type ShortcutItemProps = React.ComponentProps<"button"> & {
  icon: React.ReactNode
  /** "Show Label": a small red tag over the icon */
  label?: React.ReactNode
}

function ShortcutItem({ className, icon, label, children, ...props }: ShortcutItemProps) {
  return (
    <button
      type="button"
      data-slot="shortcut-item"
      className={cn("relative flex w-[66px] cursor-pointer flex-col items-center gap-1 outline-none focus-visible:ring-3 focus-visible:ring-hds-border-info", className)}
      {...props}
    >
      <span className="flex size-8 items-center justify-center rounded-full bg-hds-interactive-selected text-hds-interactive-enabled [&_svg]:size-6">{icon}</span>
      {label && (
        <span className="absolute -top-0.5 left-[30px] flex h-3 items-center rounded-[2px] bg-hds-market-red px-0.5 text-[8px] font-bold whitespace-nowrap text-hds-neutral-0">
          {label}
        </span>
      )}
      <span className="type-metadata-10-bold w-full truncate text-hds-text-primary">{children}</span>
    </button>
  )
}

export { ShortcutItem }
