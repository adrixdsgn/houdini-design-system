import { InformationBox } from "@/components/houdini/information-box"

export default function InformationBoxDemo() {
  return (
    <div className="grid w-full gap-3 md:grid-cols-2">
      {(["neutral", "info", "warning", "error"] as const).map((variant) => (
        <InformationBox key={variant} variant={variant} title="Keep your message short" action="Action">
          Make the description as clear as possible.
        </InformationBox>
      ))}
    </div>
  )
}
