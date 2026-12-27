import { Bookmark } from "lucide-react"

import { Button } from "@/components/houdini/button"

const variants = ["filled", "outline", "inverse", "critical", "sell", "neutral"] as const

export default function IconButtonDemo() {
  return (
    <div className="flex flex-wrap gap-6">
      {variants.map((variant) => (
        <div key={variant} className="flex items-center gap-2">
          {(["icon-48", "icon-40", "icon-32"] as const).map((size) => (
            <Button key={size} variant={variant} size={size} aria-label={`Bookmark (${variant})`}>
              <Bookmark />
            </Button>
          ))}
        </div>
      ))}
    </div>
  )
}
