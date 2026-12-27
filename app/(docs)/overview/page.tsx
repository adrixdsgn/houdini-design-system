import type { Metadata } from "next"
import Link from "next/link"

import { H2, PageHeader } from "@/components/docs/page-header"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { implementedCount } from "@/lib/component-docs"
import { componentPages, figma, figmaUrl, logoIndex, logos, tokens } from "@/lib/data"

export const metadata: Metadata = { title: "Overview" }

export default function Overview() {
  const sets = componentPages.reduce((n, p) => n + p.items.length, 0)
  const names = logoIndex.tickers.length + logoIndex.sets.reduce((n, s) => n + s.names.length, 0)
  const stats = [
    [tokens.color.length, "color styles", "/foundations/color"],
    [tokens.text.length, "text styles", "/foundations/typography"],
    [tokens.shadow.length, "shadow styles", "/foundations/elevation"],
    [sets, "components & sets", "/components"],
    [`${implementedCount}/${componentPages.length}`, "component pages with code", "/components"],
    [logos.length, "logo files", "/assets/logos"],
    [names, "logo names indexed", "/assets/logo-index"],
  ] as const

  return (
    <>
      <PageHeader section="Get started" title="Overview">
        One reference for Houdini tokens, mobile components and logo collections.
      </PageHeader>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map(([n, label, href]) => (
          <Link key={label} href={href}>
            <Card className="h-full transition-colors hover:bg-muted">
              <CardHeader>
                <CardTitle className="text-3xl font-black">{n}</CardTitle>
                <CardDescription>{label}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>

      <H2>How this stays the source of truth</H2>
      <ul className="list-disc space-y-2 pl-5">
        <li>Design data lives in <code>data/</code>. CSS variables, Tailwind theme, exports and the registry are generated from it.</li>
        <li>Components in <code>components/houdini/</code> are the code shown on each component page, read directly from the files.</li>
        <li>Components without code are listed with their Figma variants and properties, and are not approximated.</li>
      </ul>

      <H2>Figma sources</H2>
      <ul className="list-disc space-y-2 pl-5">
        {([["Design Tokens", "tokens", "40002004:922"], ["Mobile UI Kit", "kit", "11:9"], ["Logo Collections", "logos", "238:130"]] as const).map(
          ([title, file, node]) => (
            <li key={file}>
              <a className="text-primary underline underline-offset-4" href={figmaUrl(file, node)} target="_blank" rel="noopener noreferrer">
                {title} ↗
              </a>
            </li>
          )
        )}
      </ul>
      <p className="mt-6 text-sm text-muted-foreground">
        A snapshot compiled on {figma.compiledOn}. It is a working reference, not an official Ajaib publication. Where it differs from Figma, Figma wins.
      </p>
    </>
  )
}
