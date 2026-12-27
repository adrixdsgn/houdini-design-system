import type { Metadata } from "next"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { Download } from "lucide-react"

import { CodeBlock } from "@/components/docs/code-block"
import { PageHeader } from "@/components/docs/page-header"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export const metadata: Metadata = { title: "Export tokens" }

const FILES = [
  ["shadcn", "shadcn/ui theme", "houdini-shadcn.css"],
  ["css", "CSS variables", "houdini.css"],
  ["json", "Tokens JSON", "houdini.tokens.json"],
] as const

export default function Export() {
  return (
    <>
      <PageHeader section="Resources" title="Export tokens">
        Generated from the same data as this site. The shadcn theme maps semantic tokens to shadcn/ui variable names; that mapping is a suggestion, not part of Houdini.
      </PageHeader>
      <Tabs defaultValue="shadcn">
        <TabsList>
          {FILES.map(([id, title]) => <TabsTrigger key={id} value={id}>{title}</TabsTrigger>)}
        </TabsList>
        {FILES.map(([id, , file]) => (
          <TabsContent key={id} value={id} className="space-y-3">
            <Button asChild variant="outline" className="mt-3">
              <a href={`/tokens/${file}`} download><Download /> {file}</a>
            </Button>
            <CodeBlock code={readFileSync(join(process.cwd(), "public", "tokens", file), "utf8")} />
          </TabsContent>
        ))}
      </Tabs>
    </>
  )
}
