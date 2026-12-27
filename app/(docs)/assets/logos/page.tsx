import type { Metadata } from "next"

import { LogoGallery } from "@/components/docs/logo-gallery"
import { PageHeader } from "@/components/docs/page-header"
import { figma, logos } from "@/lib/data"

export const metadata: Metadata = { title: "Logos" }

export default function Logos() {
  return (
    <>
      <PageHeader section="Assets" title="Logos">
        SVG files for the core sets. Third-party marks belong to their owners.
      </PageHeader>
      <LogoGallery logos={logos} figmaFile={figma.logos} />
    </>
  )
}
