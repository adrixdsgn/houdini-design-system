import { CircleCheck, PiggyBank, Zap } from "lucide-react"

import { Badge, MultiplierBadge, PrimeBadge } from "@/components/houdini/badge"

export default function BadgeDemo() {
  return (
    <div className="flex max-w-sm flex-col gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <PrimeBadge />
        <PrimeBadge locked />
        <Badge variant="notation">B</Badge>
        <Badge variant="counter">6</Badge>
        <Badge variant="reward">Hadiah</Badge>
        <Badge variant="buy">Beli</Badge>
        <Badge variant="sell">Jual</Badge>
        <Badge variant="pocket"><PiggyBank />Pocket Plus</Badge>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <MultiplierBadge>5x</MultiplierBadge>
        <MultiplierBadge type="margin">5x</MultiplierBadge>
        <MultiplierBadge size="small">5x</MultiplierBadge>
        <Badge variant="campaign">0% Fee</Badge>
        <Badge variant="campaign-small">0% Fee</Badge>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Badge variant="margin">Margin</Badge>
        <Badge variant="cash">Cash</Badge>
        <Badge variant="cash-limit"><Zap />Cash Limit</Badge>
        <Badge variant="asset-limit">Asset Limit</Badge>
        <Badge variant="asset"><CircleCheck />Dijamin Negara</Badge>
        <Badge variant="asset">Indeks</Badge>
      </div>
    </div>
  )
}
