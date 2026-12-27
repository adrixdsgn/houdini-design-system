import * as React from "react"

import { cn } from "@/lib/utils"

function Spinner({ size = "small", className, ...props }: React.ComponentProps<"span"> & { size?: "small" | "large" }) {
  return (
    <span
      data-slot="spinner"
      role="status"
      aria-label="Loading"
      className={cn(
        "inline-block animate-spin rounded-full border-hds-ajaib-blue-5/20 border-t-hds-ajaib-blue-5",
        size === "small" ? "size-4 border-2" : "size-12 border-[5px]",
        className
      )}
      {...props}
    />
  )
}

export { Spinner }
