"use client"

import * as React from "react"
import { Check, Copy } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"

export async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    toast.success(`Copied ${text.length > 40 ? "to clipboard" : text}`)
  } catch {
    toast.error("Could not access the clipboard")
  }
}

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [done, setDone] = React.useState(false)

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label={label}
      onClick={async () => {
        await copy(text)
        setDone(true)
        setTimeout(() => setDone(false), 1400)
      }}
    >
      {done ? <Check /> : <Copy />}
    </Button>
  )
}

/** Wrap any block to make it copy `text` on click. */
export function Copyable({ text, ...props }: React.ComponentProps<"button"> & { text: string }) {
  return <button type="button" title={`Copy ${text}`} onClick={() => copy(text)} {...props} />
}
