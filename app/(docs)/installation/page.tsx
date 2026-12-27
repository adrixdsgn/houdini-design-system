import type { Metadata } from "next"

import { CodeBlock } from "@/components/docs/code-block"
import { H2, PageHeader } from "@/components/docs/page-header"

export const metadata: Metadata = { title: "Installation" }

export default function Installation() {
  return (
    <>
      <PageHeader section="Get started" title="Installation">
        Houdini is distributed as a shadcn registry: components are copied into your codebase and built on Radix UI and Tailwind CSS v4.
      </PageHeader>

      <H2>1. Set up shadcn</H2>
      <CodeBlock code="pnpm dlx shadcn@latest init" />

      <H2>2. Add the tokens</H2>
      <p className="mb-3">Run this docs site, then point the CLI at it. Replace the host once the site is deployed.</p>
      <CodeBlock code="pnpm dlx shadcn@latest add http://localhost:3000/r/tokens.json" />

      <H2>3. Add components</H2>
      <CodeBlock code="pnpm dlx shadcn@latest add http://localhost:3000/r/button.json" />

      <H2>4. Load Lato</H2>
      <CodeBlock
        code={`import { Lato } from "next/font/google"

const lato = Lato({ subsets: ["latin"], weight: ["400", "700", "900"] })

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={lato.className}>
      <body>{children}</body>
    </html>
  )
}`}
      />
    </>
  )
}
