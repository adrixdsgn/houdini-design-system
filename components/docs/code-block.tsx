import { CopyButton } from "@/components/docs/copy"
import { cn } from "@/lib/utils"

export function CodeBlock({ code, className }: { code: string; className?: string }) {
  return (
    <div className={cn("relative overflow-hidden rounded-lg border bg-muted", className)}>
      <div className="absolute top-2 right-2 rounded-md bg-muted">
        <CopyButton text={code} label="Copy code" />
      </div>
      <pre className="max-h-[420px] overflow-auto p-4 pr-12 font-mono text-xs leading-5">
        <code>{code}</code>
      </pre>
    </div>
  )
}
