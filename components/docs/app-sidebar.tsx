"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronRight } from "lucide-react"

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { nav } from "@/lib/nav"

export type ComponentLink = { title: string; href: string; live: boolean }

export function AppSidebar({ components }: { components: ComponentLink[] }) {
  const pathname = usePathname()
  const { setOpenMobile } = useSidebar()

  const link = (item: { title: string; href: string }, extra?: React.ReactNode) => (
    <SidebarMenuItem key={item.href}>
      <SidebarMenuButton asChild isActive={pathname === item.href}>
        <Link href={item.href} onClick={() => setOpenMobile(false)} aria-current={pathname === item.href ? "page" : undefined}>
          <span>{item.title}</span>
          {extra}
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  )

  const [start, foundations, ...rest] = nav
  const group = (section: (typeof nav)[number]) => (
    <SidebarGroup key={section.title}>
      <SidebarGroupLabel>{section.title}</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>{section.items.map((item) => link(item))}</SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )

  return (
    <Sidebar>
      <SidebarHeader>
        <Link href="/" className="px-2 py-2 text-lg font-black">
          Houdini <span className="text-xs font-bold text-muted-foreground">BETA</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        {group(start)}
        {group(foundations)}
        <Collapsible defaultOpen className="group/collapsible">
          <SidebarGroup>
            <SidebarGroupLabel asChild>
              <CollapsibleTrigger>
                Components
                <ChevronRight className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />
              </CollapsibleTrigger>
            </SidebarGroupLabel>
            <CollapsibleContent>
              <SidebarGroupContent>
                <SidebarMenu>
                  {link({ title: "All components", href: "/components" })}
                  {components.map((c) =>
                    link(
                      c,
                      c.live && <span className="ml-auto size-1.5 rounded-full bg-hds-status-success" title="Has a code component" />
                    )
                  )}
                </SidebarMenu>
              </SidebarGroupContent>
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>
        {rest.map(group)}
      </SidebarContent>
      <SidebarFooter>
        <p className="p-2 text-xs text-muted-foreground">Compiled from three Figma files. Where they differ, Figma wins.</p>
      </SidebarFooter>
    </Sidebar>
  )
}
