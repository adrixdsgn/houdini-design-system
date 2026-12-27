import { AppSidebar } from "@/components/docs/app-sidebar"
import { Search } from "@/components/docs/search"
import { ThemeToggle } from "@/components/docs/theme-toggle"
import { Separator } from "@/components/ui/separator"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { hasExamples } from "@/lib/component-docs"
import { componentPages } from "@/lib/data"
import { searchIndex } from "@/lib/search-index"

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const components = componentPages
    .map((p) => ({ title: p.title, href: `/components/${p.slug}`, live: hasExamples(p) }))
    .sort((a, b) => a.title.localeCompare(b.title))

  return (
    <SidebarProvider>
      <AppSidebar components={components} />
      <SidebarInset className="min-w-0">
        <header className="sticky top-0 z-40 flex h-14 items-center gap-2 border-b bg-background px-4">
          <SidebarTrigger />
          <Separator orientation="vertical" className="h-4! self-center!" />
          <Search entries={searchIndex()} />
          <ThemeToggle />
        </header>
        <div className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-10">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  )
}
