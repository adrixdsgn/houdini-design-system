import { Spinner } from "@/components/houdini/spinner"

export default function SpinnerDemo() {
  return (
    <div className="flex items-center gap-8">
      <Spinner />
      <Spinner size="large" />
    </div>
  )
}
