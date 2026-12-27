import { Alert } from "@/components/houdini/alert"

export default function AlertDemo() {
  return (
    <div className="flex w-full flex-col items-center gap-3">
      {(["success", "warning", "error", "neutral"] as const).map((state) => (
        <Alert key={state} state={state} action="Action">Alert copy goes here</Alert>
      ))}
    </div>
  )
}
