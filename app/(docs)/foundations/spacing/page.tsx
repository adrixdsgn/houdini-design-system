import type { Metadata } from "next"

import { Copyable } from "@/components/docs/copy"
import { H2, PageHeader } from "@/components/docs/page-header"

export const metadata: Metadata = { title: "Spacing & layout" }

const SPACING = [2, 4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 56, 64]

export default function Spacing() {
  return (
    <>
      <PageHeader section="Foundations" title="Spacing & layout">
        From the spacer components and layout grid styles. Spacing is not published as variables in Figma. Click to copy.
      </PageHeader>
      <div className="rounded-lg border p-4">
        {SPACING.map((n) => (
          <Copyable key={n} text={`${n}px`} className="flex w-full cursor-pointer items-center gap-4 py-1 text-left">
            <code className="w-28 text-xs">Spacer/{n}px</code>
            <code className="w-12 text-xs text-muted-foreground">{n / 4}</code>
            <span className="h-3 rounded-xs bg-primary" style={{ width: n * 4 }} />
          </Copyable>
        ))}
      </div>
      <p className="mt-2 text-sm text-muted-foreground">The middle column is the Tailwind spacing step, e.g. 3 = <code>p-3</code> = 12px.</p>

      <H2>Layout grids · 360 × 800 frame</H2>
      <div className="grid gap-4 md:grid-cols-3">
        {[4, 6, 8].map((n) => (
          <div key={n} className="rounded-lg border p-4">
            <p className="font-bold">{n} columns</p>
            <p className="mb-3 text-sm text-muted-foreground">Gutter 12px · margin 16px</p>
            <div className="grid h-28 gap-1.5 px-2" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>
              {Array.from({ length: n }, (_, i) => <span key={i} className="bg-hds-market-red/20" />)}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
