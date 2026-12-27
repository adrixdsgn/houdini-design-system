import "server-only"

import type { SearchEntry } from "@/components/docs/search"
import { componentPages, logoIndex, meta, slugify, tokens } from "@/lib/data"
import { nav } from "@/lib/nav"

export function searchIndex(): SearchEntry[] {
  return [
    ...nav.flatMap((s) => s.items.map((i) => ({ group: "Pages", label: i.title, href: i.href }))),
    { group: "Pages", label: "Components", href: "/components" },
    ...componentPages.flatMap((p) =>
      p.items.map((i) => ({ group: "Components", label: i.name, hint: p.title, href: `/components/${p.slug}` }))
    ),
    ...tokens.color.map((c) => {
      const name = c.n.split("::")[0].trim()
      const tab = name.startsWith("Palettes") ? "palettes" : name.startsWith("Brand") ? "brand" : name.startsWith("UI Dark") ? "dark" : "light"
      return { group: "Colors", label: name, hint: c.h, href: `/foundations/color?tab=${tab}&q=${encodeURIComponent(name.split("/").at(-1)!)}` }
    }),
    ...meta.typeStyles.map((t) => ({ group: "Text styles", label: t.label, hint: slugify(t.name), href: "/foundations/typography" })),
    ...[...logoIndex.sets.flatMap((s) => s.names), ...logoIndex.tickers].map((n) => ({
      group: "Logos",
      label: n,
      href: `/assets/logo-index?q=${encodeURIComponent(n)}`,
    })),
  ]
}
