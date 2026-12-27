import type { Metadata } from "next"

import { Copyable } from "@/components/docs/copy"
import { PageHeader } from "@/components/docs/page-header"

export const metadata: Metadata = { title: "Radius" }

const RADII = [
  [2, "Checkbox"],
  [4, "Button, input, label"],
  [8, "Pills, coachmark"],
  [12, "Information box, alert"],
  [18, "Toggle"],
] as const

export default function Radius() {
  return (
    <>
      <PageHeader section="Foundations" title="Radius">
        Observed on components. The token file publishes no radius style, so treat these as conventions.
      </PageHeader>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {RADII.map(([r, use]) => (
          <Copyable key={r} text={`${r}px`} className="cursor-pointer rounded-lg border p-4 text-left">
            <span className="block h-20 border-2 border-primary" style={{ borderRadius: r }} />
            <span className="mt-3 block font-bold">{r}px</span>
            <span className="block text-sm text-muted-foreground">{use}</span>
          </Copyable>
        ))}
      </div>
    </>
  )
}
