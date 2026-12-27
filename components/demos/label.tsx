import { Label } from "@/components/houdini/label"

const variants = [
  "neutral", "neutral-subdued", "green", "red", "red-variant", "yellow", "yellow-subdued",
  "yellow-variant", "blue", "ajaib-blue", "ajaib-blue-subdued", "ajaib-kripto-subdued", "slate-gray",
] as const

export default function LabelDemo() {
  return (
    <div className="flex flex-wrap gap-3">
      {variants.map((variant) => (
        <Label key={variant} variant={variant}>{variant}</Label>
      ))}
    </div>
  )
}
