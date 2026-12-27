import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { CodeBlock } from "@/components/docs/code-block"
import { H2, PageHeader } from "@/components/docs/page-header"
import { Preview } from "@/components/docs/preview"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { getExamples, readSource } from "@/lib/component-docs"
import { componentPages, figmaUrl, type ComponentItem } from "@/lib/data"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return componentPages.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  return { title: componentPages.find((p) => p.slug === slug)?.title }
}

/** Figma prefixes nested properties with indentation and ↳. */
const clean = (name: string) => name.replace(/↳/g, "").trim()

function ComponentSpec({ item }: { item: ComponentItem }) {
  const props = Object.entries(item.props ?? {})
  const status = /deprecat/i.test(item.name) ? "Deprecated" : /propos/i.test(item.name) ? "Proposed" : null

  return (
    <section className="mt-8">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-lg font-bold">{item.name}</h3>
        {status && <Badge variant="destructive">{status}</Badge>}
        <Badge variant="secondary">{item.variants} variant{item.variants === 1 ? "" : "s"}</Badge>
        <a href={figmaUrl("kit", item.id)} target="_blank" rel="noopener noreferrer" className="ml-auto text-sm text-primary underline underline-offset-4">
          Open in Figma ↗
        </a>
      </div>
      {item.desc && <p className="mt-2 max-w-2xl whitespace-pre-line text-muted-foreground">{item.desc}</p>}
      {props.length > 0 && (
        <div className="mt-3 rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-1/3">Property</TableHead>
                <TableHead>Values</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {props.map(([name, value]) => (
                <TableRow key={name}>
                  <TableCell className="font-mono text-xs">{clean(name)}</TableCell>
                  <TableCell className="whitespace-normal">
                    {Array.isArray(value) ? (
                      <div className="flex flex-wrap gap-1">
                        {value.map((v) => <Badge key={v} variant="outline">{v}</Badge>)}
                      </div>
                    ) : (
                      <span className="text-muted-foreground">{value.toLowerCase().replace("_", " ")}</span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </section>
  )
}

export default async function ComponentDoc({ params }: Props) {
  const { slug } = await params
  const page = componentPages.find((p) => p.slug === slug)
  if (!page) notFound()
  const examples = getExamples(slug)

  return (
    <>
      <PageHeader section="Components" title={page.title}>
        {examples.length
          ? "React components rebuilt from the Figma specs. Icons are stand-ins."
          : "Documented from Figma. There is no code component for this page yet."}
      </PageHeader>

      {examples.map(({ demo, component, title, Demo, specs }) => (
        <section key={demo} className="mb-12">
          <h2 className="mb-1 text-2xl font-bold">{title}</h2>
          <p className="mb-4 text-muted-foreground">{specs}</p>
          <Preview code={<CodeBlock code={readSource("demos", demo)} />} source={<CodeBlock code={readSource("houdini", component)} />}>
            <Demo />
          </Preview>
          <p className="mt-4 mb-2 text-sm font-bold">Install</p>
          <CodeBlock code={`pnpm dlx shadcn@latest add http://localhost:3000/r/${component}.json`} />
        </section>
      ))}

      <H2>Figma specification</H2>
      {page.items.map((item) => <ComponentSpec key={item.id} item={item} />)}
    </>
  )
}
