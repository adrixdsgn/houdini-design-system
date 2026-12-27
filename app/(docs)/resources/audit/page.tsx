import type { Metadata } from "next"

import { PageHeader } from "@/components/docs/page-header"
import { audit } from "@/lib/audit"

export const metadata: Metadata = { title: "Audit notes" }

export default function Audit() {
  return (
    <>
      <PageHeader section="Resources" title="Audit notes">
        Computed from the token data. Worth checking in Figma before treating it as final.
      </PageHeader>
      {audit().map(({ title, issues }) => (
        <section key={title} className="mb-8">
          <h2 className="mb-3 text-xl font-bold">{title} ({issues.length})</h2>
          <ul className="list-disc space-y-1.5 rounded-lg border py-4 pr-4 pl-9">
            {issues.map(([subject, text]) => (
              <li key={subject + text}><b>{subject}</b>: {text}</li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}
