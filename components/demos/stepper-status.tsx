import { StepperStatus } from "@/components/houdini/stepper-status"

export default function StepperStatusDemo() {
  return (
    <div className="flex flex-wrap gap-6">
      {(["pre", "during", "post", "done", "cancel"] as const).map((status) => (
        <span key={status} className="type-metadata-12-regular flex items-center gap-2 capitalize">
          <StepperStatus status={status} /> {status}
        </span>
      ))}
    </div>
  )
}
