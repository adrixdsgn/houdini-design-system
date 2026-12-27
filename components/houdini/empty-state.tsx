import * as React from "react"

import { cn } from "@/lib/utils"

type EmptyStateProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** "In Screen" shows a 300×200 illustration, "In Card" 240×160 */
  type?: "screen" | "card"
  illustration?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  /** A Button: size 48 in screen, 40 in card */
  action?: React.ReactNode
}

function EmptyState({ className, type = "screen", illustration, title, description, action, ...props }: EmptyStateProps) {
  return (
    <div data-slot="empty-state" className={cn("flex w-full max-w-[360px] flex-col items-center gap-4 text-center", type === "card" && "px-4", className)} {...props}>
      {illustration && (
        <div className={cn("flex max-w-full items-center justify-center [&>*]:size-full", type === "screen" ? "h-[200px] w-[300px]" : "h-40 w-60")}>
          {illustration}
        </div>
      )}
      {(title || description) && (
        <div className="flex w-full flex-col gap-2">
          {title && <p className="type-body-16-bold text-hds-text-primary">{title}</p>}
          {description && <p className="type-body-14-regular text-hds-text-tertiary">{description}</p>}
        </div>
      )}
      {action && <div className="flex w-full flex-col [&>*]:w-full">{action}</div>}
    </div>
  )
}

export { EmptyState }
