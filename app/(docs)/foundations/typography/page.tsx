import type { Metadata } from "next"

import { CopyButton } from "@/components/docs/copy"
import { PageHeader } from "@/components/docs/page-header"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { meta } from "@/lib/data"

export const metadata: Metadata = { title: "Typography" }

export default function Typography() {
  return (
    <>
      <PageHeader section="Foundations" title="Typography">
        Lato. Each style is a Tailwind utility. Google Fonts has no Lato 800, so Extra Bold renders with 900 on the web.
      </PageHeader>
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Style</TableHead>
              <TableHead>Sample</TableHead>
              <TableHead>Size / line</TableHead>
              <TableHead>Weight</TableHead>
              <TableHead />
            </TableRow>
          </TableHeader>
          <TableBody>
            {meta.typeStyles.map((t) => (
              <TableRow key={t.name}>
                <TableCell>
                  <div className="font-bold">{t.label}</div>
                  <code className="text-xs text-muted-foreground">{t.name}</code>
                </TableCell>
                <TableCell className={t.name} style={{ fontSize: t.size, lineHeight: `${t.line}px`, fontWeight: t.weight }}>
                  Investasi jadi mudah
                </TableCell>
                <TableCell>{t.size}/{t.line}px</TableCell>
                <TableCell>{t.weight}</TableCell>
                <TableCell>
                  <CopyButton text={t.name} label={`Copy ${t.name}`} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  )
}
