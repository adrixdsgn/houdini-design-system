import type { Metadata } from "next"

import { Copyable } from "@/components/docs/copy"
import { PageHeader } from "@/components/docs/page-header"
import { meta } from "@/lib/data"

export const metadata: Metadata = { title: "Elevation" }

export default function Elevation() {
  const light = Object.entries(meta.shadows).filter(([k]) => k.includes("-light-"))

  return (
    <>
      <PageHeader section="Foundations" title="Elevation">
        Low, mid and high, cast toward the top or bottom. Click to copy the Tailwind utility.
      </PageHeader>
      <div className="light grid gap-8 rounded-lg border bg-white p-8 text-[#06090d] sm:grid-cols-3">
        {light.map(([key, value]) => {
          const utility = `shadow-hds-${key.replace("-light-", "-")}`
          return (
            <Copyable key={key} text={utility} className="cursor-pointer rounded-lg p-5 text-left" style={{ boxShadow: value }}>
              <b className="block capitalize">{key.replace("-light-", " · ")}</b>
              <code className="mt-1 block text-xs">{utility}</code>
              <code className="mt-1 block text-[11px] opacity-60">{value}</code>
            </Copyable>
          )
        })}
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        The six Dark styles use the same geometry at 0% opacity, so dark mode shows no shadow.
      </p>
    </>
  )
}
