/* eslint-disable @next/next/no-img-element */
"use client"

import { Download } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

type Logo = { group: string; name: string; variant: string; figmaId: string; file: string }

export function LogoGallery({ logos, figmaFile }: { logos: Logo[]; figmaFile: string }) {
  const groups = Object.entries(Object.groupBy(logos, (l) => l.group))

  return (
    <Tabs defaultValue={groups[0]?.[0]}>
      <TabsList className="h-auto! flex-wrap">
        {groups.map(([g]) => <TabsTrigger key={g} value={g}>{g}</TabsTrigger>)}
      </TabsList>
      {groups.map(([g, items]) => (
        <TabsContent key={g} value={g}>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items!.map((l) => (
              <figure key={l.file} className="overflow-hidden rounded-lg border">
                <div className={cn("grid h-28 place-items-center border-b p-4", /White/.test(l.variant) ? "bg-[#3a83f9]" : "bg-white")}>
                  <img src={`/logos/${l.file}`} alt={l.name} className="max-h-16 max-w-40" />
                </div>
                <figcaption className="p-3 text-sm">
                  <p className="font-bold">{l.name}</p>
                  <p className="text-muted-foreground">{l.variant}</p>
                  <div className="mt-2 flex items-center gap-3">
                    <Button asChild variant="outline" size="sm">
                      <a href={`/logos/${l.file}`} download><Download /> SVG</a>
                    </Button>
                    <a
                      className="text-primary underline underline-offset-4"
                      href={`https://www.figma.com/design/${figmaFile}/?node-id=${l.figmaId.replace(":", "-")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Figma ↗
                    </a>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </TabsContent>
      ))}
    </Tabs>
  )
}
