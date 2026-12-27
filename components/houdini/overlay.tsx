import * as React from "react"

import { cn } from "@/lib/utils"

/** Scrim behind sheets and coachmarks: neutral 9 at 60%. Fills the nearest positioned parent. */
function Overlay({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="overlay" className={cn("absolute inset-0 bg-hds-transparency-overlay", className)} {...props} />
}

export { Overlay }
