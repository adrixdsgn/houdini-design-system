import type { Metadata } from "next"

import { ComponentIndex } from "@/components/docs/component-index"
import { PageHeader } from "@/components/docs/page-header"
import { hasExamples } from "@/lib/component-docs"
import { componentPages } from "@/lib/data"

export const metadata: Metadata = { title: "Components" }

export default function Components() {
  const pages = componentPages
    .map((p) => ({ slug: p.slug, title: p.title, live: hasExamples(p), names: p.items.map((i) => i.name) }))
    .sort((a, b) => Number(b.live) - Number(a.live) || a.title.localeCompare(b.title))

  return (
    <>
      <PageHeader section="Components" title="All components">
        Every public component page in the UI kit. “Code” pages have a live React component; “Spec” pages are documented from Figma.
      </PageHeader>
      <ComponentIndex pages={pages} />
    </>
  )
}
