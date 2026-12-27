import type { Metadata } from "next"
import { Suspense } from "react"

import { ColorExplorer } from "@/components/docs/color-explorer"
import { PageHeader } from "@/components/docs/page-header"
import { tokens } from "@/lib/data"

export const metadata: Metadata = { title: "Color" }

export default function Color() {
  return (
    <>
      <PageHeader section="Foundations" title="Color">
        Click a swatch to copy its CSS variable, or the hex value beneath it.
      </PageHeader>
      <Suspense>
        <ColorExplorer colors={tokens.color} />
      </Suspense>
    </>
  )
}
