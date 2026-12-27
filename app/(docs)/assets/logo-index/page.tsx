import type { Metadata } from "next"
import { Suspense } from "react"

import { LogoIndex } from "@/components/docs/logo-index"
import { PageHeader } from "@/components/docs/page-header"
import { figma, logoIndex } from "@/lib/data"

export const metadata: Metadata = { title: "Logo index" }

export default function Page() {
  const sets = [{ page: "Indo Stocks", id: "238:130", names: logoIndex.tickers }, ...logoIndex.sets]

  return (
    <>
      <PageHeader section="Assets" title="Logo index">
        Names of everything in the logo file. Indonesian stocks are listed by ticker.
      </PageHeader>
      <Suspense>
        <LogoIndex sets={sets} figmaFile={figma.logos} />
      </Suspense>
    </>
  )
}
