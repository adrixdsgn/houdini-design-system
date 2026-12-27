"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Search as SearchIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"

export type SearchEntry = { group: string; label: string; href: string; hint?: string }

export function Search({ entries }: { entries: SearchEntry[] }) {
  const router = useRouter()
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  // Filter and cap here: thousands of tickers would make the list slow.
  const results = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    const matches = q ? entries.filter((e) => e.label.toLowerCase().includes(q)) : entries.filter((e) => e.group === "Pages")
    return Object.entries(Object.groupBy(matches.slice(0, 60), (e) => e.group))
  }, [entries, query])

  const onOpenChange = (next: boolean) => {
    setOpen(next)
    if (!next) setQuery("")
  }

  return (
    <>
      <Button variant="outline" size="sm" className="ml-auto gap-2 text-muted-foreground sm:w-56 sm:justify-start" onClick={() => setOpen(true)}>
        <SearchIcon />
        <span className="hidden sm:inline">Search…</span>
        <kbd className="ml-auto hidden text-xs sm:inline">⌘K</kbd>
      </Button>
      <CommandDialog open={open} onOpenChange={onOpenChange} title="Search Houdini" description="Search pages, components, tokens and logos">
        <Command shouldFilter={false}>
          <CommandInput value={query} onValueChange={setQuery} placeholder="Search pages, components, tokens, logos…" />
          <CommandList>
            <CommandEmpty>No match.</CommandEmpty>
            {results.map(([group, items]) => (
              <CommandGroup key={group} heading={group}>
                {items!.map((item) => (
                  <CommandItem
                    key={group + item.label + item.href}
                    value={group + item.label + item.href}
                    onSelect={() => {
                      onOpenChange(false)
                      router.push(item.href)
                    }}
                  >
                    <span>{item.label}</span>
                    {item.hint && <span className="ml-auto text-xs text-muted-foreground">{item.hint}</span>}
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}
