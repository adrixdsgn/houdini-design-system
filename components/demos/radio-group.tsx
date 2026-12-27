import { RadioGroup, RadioGroupItem } from "@/components/houdini/radio-group"

export default function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="market" aria-label="Order type">
      {[["market", "Market order"], ["limit", "Limit order"], ["stop", "Stop order (disabled)"]].map(([value, text]) => (
        <label key={value} className="type-body-14-regular flex items-center gap-2">
          <RadioGroupItem value={value} disabled={value === "stop"} /> {text}
        </label>
      ))}
    </RadioGroup>
  )
}
