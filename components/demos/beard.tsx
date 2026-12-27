import { Gift, ShieldCheck } from "lucide-react"

import { Beard } from "@/components/houdini/beard"

export default function BeardDemo() {
  return (
    <div className="flex w-full max-w-[328px] flex-col gap-4">
      <div>
        <div className="h-16 rounded-t-[12px] border border-hds-border-secondary" />
        <Beard icon={<Gift />}>Potensi Bonus Tambahan Rp102.202.334</Beard>
      </div>
      <div>
        <Beard placement="top" tone="blue" icon={<ShieldCheck />}>Atur saham yang dijadikan aset jaminan</Beard>
        <div className="h-16 rounded-b-[12px] border border-hds-border-secondary" />
      </div>
    </div>
  )
}
