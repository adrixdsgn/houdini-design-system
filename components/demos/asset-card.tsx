import { CircleCheck, Landmark, Trophy } from "lucide-react"

import { AssetCard } from "@/components/houdini/asset-card"
import { PriceChange } from "@/components/houdini/asset-identifier"
import { Badge } from "@/components/houdini/badge"
import { Label } from "@/components/houdini/label"

export default function AssetCardDemo() {
  return (
    <AssetCard
      logo={<Landmark />}
      code="FR0026"
      name="Obligasi FR"
      badge={<Badge variant="asset"><CircleCheck />Dijamin Negara</Badge>}
      labels={
        <>
          <Label variant="green" bold={false}>Syariah</Label>
          <Label bold={false}>Kupon 6,625%</Label>
          <Label bold={false}>Tenor 19 thn 4 bln</Label>
        </>
      }
      stats={[
        { label: "Harga Beli", value: "Rp1.150.000" },
        { label: "Penerimaan Kupon", value: "per 6 bulan" },
        { label: "Performa 1 Bulan", value: <PriceChange direction="down" className="font-bold">50 (-2,5%)</PriceChange> },
      ]}
      notifierIcon={<Trophy />}
      notifier="Kupon Tertinggi untuk investasi jangka panjang"
    />
  )
}
