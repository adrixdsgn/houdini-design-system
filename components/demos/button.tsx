import { Button } from "@/components/houdini/button"

const variants = ["filled", "sell", "outline", "neutral", "subtle", "inverse", "critical"] as const

export default function ButtonDemo() {
  return (
    <div className="flex flex-col gap-3">
      {variants.map((variant) => (
        <div key={variant} className="flex flex-wrap items-center gap-3">
          <span className="w-16 text-xs text-hds-text-tertiary capitalize">{variant}</span>
          <Button variant={variant} size="48">Label</Button>
          <Button variant={variant} size="40">Label</Button>
          <Button variant={variant} size="32">Label</Button>
          <Button variant={variant} size="48" disabled>Disabled</Button>
        </div>
      ))}
    </div>
  )
}
