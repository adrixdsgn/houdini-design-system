import { Pills, PillsItem } from "@/components/houdini/pills"

export default function PillsDemo() {
  return (
    <div className="flex flex-col gap-4">
      {(["default", "outline"] as const).map((variant) =>
        (["large", "small", "xsmall"] as const).map((size) => (
          <Pills key={variant + size} type="single" defaultValue="all" variant={variant} size={size} aria-label={`${variant} ${size}`}>
            <PillsItem value="all">All</PillsItem>
            <PillsItem value="stocks">Stocks</PillsItem>
            <PillsItem value="funds">Mutual funds</PillsItem>
          </Pills>
        ))
      )}
    </div>
  )
}
