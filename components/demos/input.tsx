import { Search } from "lucide-react"

import { Input } from "@/components/houdini/input"

export default function InputDemo() {
  return (
    <div className="grid w-full max-w-xl gap-6 sm:grid-cols-2">
      <Input title="Title" placeholder="Placeholder" />
      <Input title="Title" placeholder="32px size" size="32" leading={<Search className="size-4" />} />
      <Input title="Title" defaultValue="Placeholder" error hint="Text hint" />
      <Input title="Title" placeholder="Disabled" disabled />
    </div>
  )
}
