import { Bell, MessageCircle, SquarePen } from "lucide-react"

import { Button } from "@/components/houdini/button"
import { DockedAction, DockedButton } from "@/components/houdini/docked-button"

export default function DockedButtonDemo() {
  return (
    <div className="flex w-full max-w-[360px] flex-col gap-8">
      <DockedButton>
        <Button>Label</Button>
      </DockedButton>
      <DockedButton>
        <Button variant="inverse">Label</Button>
        <Button>Label</Button>
      </DockedButton>
      <DockedButton layout="stacked">
        <Button>Label</Button>
        <Button variant="inverse">Label</Button>
      </DockedButton>
      {/* Stock_Docked_Btn */}
      <DockedButton className="gap-2">
        <div className="flex shrink-0 gap-1">
          <DockedAction icon={<MessageCircle />}>Konsultasi</DockedAction>
          <DockedAction icon={<Bell />}>Alert</DockedAction>
          <DockedAction icon={<SquarePen />}>Post</DockedAction>
        </div>
        <Button>Beli</Button>
      </DockedButton>
    </div>
  )
}
