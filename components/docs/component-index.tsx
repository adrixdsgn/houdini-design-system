"use client"

import * as React from "react"
import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

type Entry = { slug: string; title: string; live: boolean; names: string[] }

export function ComponentIndex({ pages }: { pages: Entry[] }) {
  const [query, setQuery] = React.useState("")
  const q = query.toLowerCase()
  const shown = pages.filter((p) => [p.title, ...p.names].some((n) => n.toLowerCase().includes(q)))

  return (
    <>
      <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter components…" aria-label="Filter components" className="mb-6 max-w-sm" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <Link key={p.slug} href={`/components/${p.slug}`}>
            <Card className="h-full transition-colors hover:bg-muted">
              <CardHeader>
                <CardTitle className="font-bold">{p.title}</CardTitle>
                <CardDescription className="line-clamp-2">{p.names.join(", ")}</CardDescription>
              </CardHeader>
              <CardContent>
                <Badge variant={p.live ? "default" : "outline"}>{p.live ? "Code" : "Spec"}</Badge>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
      {!shown.length && <p className="text-muted-foreground">No match.</p>}
    </>
  )
}
