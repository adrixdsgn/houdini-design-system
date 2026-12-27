import * as React from "react"

import { cn } from "@/lib/utils"

type CarouselIndicatorProps = Omit<React.ComponentProps<"div">, "onSelect"> & {
  count: number
  /** Zero-based index of the visible slide */
  current: number
}

/** "Pagination": one 16×2 bar per slide, 4px apart. Figma covers 2 to 7 slides. */
function Pagination({ className, count, current, ...props }: CarouselIndicatorProps) {
  return (
    <div data-slot="pagination" role="img" aria-label={`Slide ${current + 1} of ${count}`} className={cn("flex gap-1", className)} {...props}>
      {Array.from({ length: count }, (_, i) => (
        <span key={i} className={cn("h-0.5 w-4", i === current ? "bg-hds-interactive-enabled" : "bg-hds-decorative-blue-variant")} />
      ))}
    </div>
  )
}

/** "Scrolling": a 16px thumb on a 48×4 track. */
function ScrollingIndicator({
  className,
  position = "left",
  ...props
}: React.ComponentProps<"div"> & { position?: "left" | "center" | "right" }) {
  return (
    <div data-slot="scrolling-indicator" aria-hidden className={cn("h-1 w-12 rounded-full bg-hds-decorative-blue-variant", className)} {...props}>
      <div
        className={cn(
          "h-full w-4 rounded-full bg-hds-interactive-enabled transition-transform",
          position === "center" && "translate-x-4",
          position === "right" && "translate-x-8"
        )}
      />
    </div>
  )
}

export { Pagination, ScrollingIndicator }
