"use client"

import * as React from "react"
import { useSearchParams } from "next/navigation"

import { Copyable } from "@/components/docs/copy"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { alias, contrast, cssVar, hexValue, luminance, type ColorStyle } from "@/lib/color"

export function ColorExplorer({ colors }: { colors: ColorStyle[] }) {
  const params = useSearchParams()
  // Remount when search navigates to another token.
  return <Explorer key={params.toString()} colors={colors} initialTab={params.get("tab") ?? "light"} initialQuery={params.get("q") ?? ""} />
}

function Swatch({ color, name, note }: { color: ColorStyle; name: string; note?: string }) {
  const value = hexValue(color)
  return (
    <div className="overflow-hidden rounded-lg border bg-card">
      <Copyable text={`var(${cssVar(color)})`} className="block h-16 w-full cursor-pointer border-b" style={{ background: value }} aria-label={`Copy CSS variable for ${name}`} />
      <div className="space-y-0.5 p-3">
        <p className="text-sm font-bold break-words">{name}</p>
        <Copyable text={value} className="cursor-pointer text-xs text-muted-foreground">
          {value}
          {alias(color) && ` · ${alias(color)}`}
        </Copyable>
        <p className="font-mono text-[11px] break-all text-muted-foreground">{cssVar(color)}</p>
        {note && <p className="text-xs text-muted-foreground">{note}</p>}
      </div>
    </div>
  )
}

function Explorer({ colors, initialTab, initialQuery }: { colors: ColorStyle[]; initialTab: string; initialQuery: string }) {
  const [query, setQuery] = React.useState(initialQuery)
  const q = query.toLowerCase()
  const hit = (c: ColorStyle) => (c.n + c.h + c.d + cssVar(c)).toLowerCase().includes(q)

  const semantic = (root: "UI Light" | "UI Dark") => {
    const list = colors.filter((c) => c.n.startsWith(root))
    const background = list.find((c) => c.n.endsWith("/BackgroundPrimary"))!.h
    const groups = Object.entries(Object.groupBy(list.filter(hit), (c) => c.n.split("/")[1]))
    if (!groups.length) return <p className="text-muted-foreground">No match.</p>
    return groups.map(([group, items]) => (
      <section key={group}>
        <h2 className="mt-8 mb-3 text-xl font-bold">{group}</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {items!.map((c) => {
            const name = c.n.split("/")[2]
            const ratio = group === "Text" && !/Inverse/.test(name) ? contrast(c.h, background) : null
            return <Swatch key={c.n} color={c} name={name} note={ratio ? `${ratio.toFixed(1)}:1 on background${ratio < 4.5 ? " · below AA" : ""}` : undefined} />
          })}
        </div>
      </section>
    ))
  }

  const palettes = Object.entries(Object.groupBy(colors.filter((c) => c.n.startsWith("Palettes/")), (c) => c.n.split("/")[1]))

  return (
    <Tabs defaultValue={initialTab}>
      <div className="flex flex-wrap items-center gap-3">
        <TabsList>
          <TabsTrigger value="light">Semantic · Light</TabsTrigger>
          <TabsTrigger value="dark">Semantic · Dark</TabsTrigger>
          <TabsTrigger value="palettes">Palettes</TabsTrigger>
          <TabsTrigger value="brand">Brand</TabsTrigger>
        </TabsList>
        <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search token, alias or hex" aria-label="Search colors" className="max-w-xs" />
      </div>
      <TabsContent value="light">{semantic("UI Light")}</TabsContent>
      <TabsContent value="dark">{semantic("UI Dark")}</TabsContent>
      <TabsContent value="palettes">
        {palettes.map(([name, ramp]) => (
          <section key={name} className="mt-6">
            <h2 className="mb-2 font-bold">{name}</h2>
            <div className="grid grid-cols-5 gap-1 md:grid-cols-11">
              {ramp!.map((c) => (
                <Copyable
                  key={c.n}
                  text={c.h}
                  className="flex h-16 cursor-pointer flex-col justify-end rounded-md border p-1 text-center text-[11px] leading-tight"
                  style={{ background: c.h, color: luminance(c.h) > 0.3 ? "#06090d" : "#fff", opacity: hit(c) ? 1 : 0.15 }}
                >
                  <b>{c.n.split("-").at(-1)}</b>
                  {c.h}
                </Copyable>
              ))}
            </div>
          </section>
        ))}
      </TabsContent>
      <TabsContent value="brand">
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
          {colors.filter((c) => c.n.startsWith("Brand/") && hit(c)).map((c) => (
            <Swatch key={c.n} color={c} name={c.n.split("/")[1].split("::")[0].trim()} />
          ))}
        </div>
      </TabsContent>
    </Tabs>
  )
}
