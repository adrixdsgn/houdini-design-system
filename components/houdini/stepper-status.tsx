import * as React from "react"
import { Check, X } from "lucide-react"

import { cn } from "@/lib/utils"

const STATUS = {
  pre: { dot: "bg-hds-interactive-disabled-subdued", mark: null, name: "Not started" },
  during: { dot: "bg-hds-interactive-enabled", mark: <span className="size-[5px] rounded-full bg-hds-neutral-0" />, name: "In progress" },
  post: { dot: "bg-hds-interactive-enabled", mark: <span className="size-[7px] rounded-full border border-hds-neutral-0" />, name: "Passed" },
  done: { dot: "bg-hds-interactive-enabled", mark: <Check className="size-2.5" strokeWidth={4} />, name: "Done" },
  cancel: { dot: "bg-hds-market-red", mark: <X className="size-2.5" strokeWidth={4} />, name: "Cancelled" },
}

function StepperStatus({ status, className, ...props }: React.ComponentProps<"span"> & { status: keyof typeof STATUS }) {
  const { dot, mark, name } = STATUS[status]
  return (
    <span
      data-slot="stepper-status"
      role="img"
      aria-label={name}
      className={cn("inline-grid size-[13px] place-items-center rounded-full text-hds-neutral-0", dot, className)}
      {...props}
    >
      {mark}
    </span>
  )
}

export { StepperStatus }
