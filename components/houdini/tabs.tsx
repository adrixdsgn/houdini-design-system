"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function Tabs({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return <TabsPrimitive.Root data-slot="tabs" className={cn("w-full", className)} {...props} />
}

/** `scrollable` matches "Scrollable Tabs"; the default stretches items ("Fixed Tabs"). */
function TabsList({ className, scrollable, ...props }: React.ComponentProps<typeof TabsPrimitive.List> & { scrollable?: boolean }) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-scrollable={scrollable || undefined}
      className={cn("group/tabs flex w-full data-scrollable:overflow-x-auto", className)}
      {...props}
    />
  )
}

function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "type-body-14-bold h-10 flex-1 cursor-pointer border-b-4 border-transparent px-4 whitespace-nowrap text-hds-text-tertiary outline-none group-data-scrollable/tabs:flex-none focus-visible:bg-hds-interactive-selected data-[state=active]:border-hds-interactive-enabled data-[state=active]:text-hds-interactive-enabled",
        className
      )}
      {...props}
    />
  )
}

const TabsContent = TabsPrimitive.Content

export { Tabs, TabsList, TabsTrigger, TabsContent }
