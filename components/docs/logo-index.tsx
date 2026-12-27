"use client"

import * as React from "react"
import { useSearchParams } from "next/navigation"
import { ChevronRight } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Input } from "@/components/ui/input"

type Set = { page: string; id: string; names: string[] }

export function LogoIndex(props: { sets: Set[]; figmaFile: string }) {
  const q = useSearchParams().get("q") ?? ""
  return <Index key={q} initialQuery={q} {...props} />
}

function Index({ sets, figmaFile, initialQuery }: { sets: Set[]; figmaFile: string; initialQuery: string }) {
  const [query, setQuery] = React.useState(initialQuery)
  const [opened, setOpened] = React.useState<Record<string, boolean>>({})
  const q = query.toLowerCase()
  const shown = sets.map((s) => ({ ...s, names: s.names.filter((n) => n.toLowerCase().includes(q)) })).filter((s) => s.names.length)

  return (
    <>
      <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search e.g. BBCA, PDAM, Mandiri" aria-label="Search logos" className="mb-4 max-w-sm" />
      {shown.map((s) => (
        <Collapsible
          key={s.page}
          open={opened[s.page] ?? q !== ""}
          onOpenChange={(open) => setOpened((o) => ({ ...o, [s.page]: open }))}
          className="group mb-2 rounded-lg border"
        >
          <CollapsibleTrigger className="flex w-full cursor-pointer items-center gap-2 p-3 text-left">
            <ChevronRight className="size-4 transition-transform group-data-[state=open]:rotate-90" />
            <span className="font-bold">{s.page}</span>
            <Badge variant="secondary">{s.names.length}</Badge>
          </CollapsibleTrigger>
          <CollapsibleContent className="px-3 pb-3">
            <a
              className="text-sm text-primary underline underline-offset-4"
              href={`https://www.figma.com/design/${figmaFile}/?node-id=${s.id.replace(":", "-")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Figma ↗
            </a>
            <div className="mt-3 flex flex-wrap gap-1">
              {s.names.map((n, i) => <Badge key={n + i} variant="outline">{n.replace(/^.*Provider\/\s*/, "")}</Badge>)}
            </div>
          </CollapsibleContent>
        </Collapsible>
      ))}
      {!shown.length && <p className="text-muted-foreground">No match.</p>}
    </>
  )
}
