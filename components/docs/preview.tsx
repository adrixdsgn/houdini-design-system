"use client"

import * as React from "react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { cn } from "@/lib/utils"

export function Preview({ children, code, source }: { children: React.ReactNode; code: React.ReactNode; source: React.ReactNode }) {
  const [theme, setTheme] = React.useState("light")

  return (
    <Tabs defaultValue="preview">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <TabsList>
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">Usage</TabsTrigger>
          <TabsTrigger value="source">Source</TabsTrigger>
        </TabsList>
        <ToggleGroup type="single" size="sm" variant="outline" value={theme} onValueChange={(v) => v && setTheme(v)} aria-label="Preview theme">
          <ToggleGroupItem value="light">Light</ToggleGroupItem>
          <ToggleGroupItem value="dark">Dark</ToggleGroupItem>
        </ToggleGroup>
      </div>
      <TabsContent value="preview">
        <div className={cn(theme, "flex min-h-40 items-center justify-center overflow-x-auto rounded-lg border bg-hds-background-primary p-6 text-hds-text-primary sm:p-10")}>
          {children}
        </div>
      </TabsContent>
      <TabsContent value="code">{code}</TabsContent>
      <TabsContent value="source">{source}</TabsContent>
    </Tabs>
  )
}
