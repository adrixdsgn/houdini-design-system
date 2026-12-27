import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const topBarVariants = cva("flex h-[52px] w-full max-w-[360px] items-center gap-0 px-2", {
  variants: {
    color: {
      white: "bg-hds-background-primary text-hds-text-primary",
      blue: "bg-hds-background-blue text-hds-neutral-0",
      crypto: "bg-hds-background-purple text-hds-neutral-0",
      prime: "bg-hds-background-prime text-hds-neutral-0",
    },
    /** "Overflow": content is scrolled under the bar */
    overflow: { true: "shadow-hds-bottom-low", false: "" },
  },
  defaultVariants: { color: "white", overflow: false },
})

type TopBarProps = Omit<React.ComponentProps<"header">, "title" | "color"> &
  VariantProps<typeof topBarVariants> & {
    title?: React.ReactNode
    subtitle?: React.ReactNode
    leading?: React.ReactNode
    /** Up to three TopBarAction buttons */
    actions?: React.ReactNode
    /** Logo or image before the title */
    image?: React.ReactNode
  }

/** "Simple Top Bars". The OS status bar is not part of the component. */
function TopBar({ className, color, overflow, title, subtitle, leading, actions, image, children, ...props }: TopBarProps) {
  return (
    <header data-slot="top-bar" className={cn(topBarVariants({ color, overflow }), className)} {...props}>
      {leading}
      {children ?? (
        <div className="flex min-w-0 flex-1 items-center gap-2 px-2">
          {image}
          <div className="min-w-0">
            {title && <p className="type-subheader-18-bold truncate">{title}</p>}
            {subtitle && <p className="type-metadata-12-regular truncate opacity-80">{subtitle}</p>}
          </div>
        </div>
      )}
      {actions}
    </header>
  )
}

function TopBarAction({ className, notify, children, ...props }: React.ComponentProps<"button"> & { notify?: boolean }) {
  return (
    <button
      type="button"
      data-slot="top-bar-action"
      className={cn(
        "relative flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-[4px] outline-none focus-visible:ring-3 focus-visible:ring-hds-border-info [&_svg]:size-6",
        className
      )}
      {...props}
    >
      {children}
      {notify && <span className="absolute top-2.5 right-2.5 size-2 rounded-full bg-hds-market-red" />}
    </button>
  )
}

export { TopBar, TopBarAction, topBarVariants }
