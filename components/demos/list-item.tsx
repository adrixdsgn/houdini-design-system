import { ArrowDownWideNarrow } from "lucide-react"

import { AssetIdentifier, PriceChange } from "@/components/houdini/asset-identifier"
import { Label } from "@/components/houdini/label"
import { ListItem, ListItemSkeleton, ListTitle } from "@/components/houdini/list-item"

export default function ListItemDemo() {
  const row = {
    leading: <AssetIdentifier code="BBCA" name="Bank Central Asia Tbk." />,
    value: "5.000",
    change: <PriceChange direction="down">50 (-2,5%)</PriceChange>,
  }
  const labels = (
    <>
      <Label variant="green" bold={false}>Syariah</Label>
      <Label bold={false}>Kupon 6,625%</Label>
      <Label bold={false}>Tenor 19 thn 4 bln</Label>
    </>
  )

  return (
    <div className="w-full max-w-[328px]">
      <ListTitle trailing={<>Price / Return<ArrowDownWideNarrow /></>}>Asset saya</ListTitle>
      <ListItem {...row} />
      <ListTitle variant="watchlist" className="mt-6" trailing="Performa Hari ini">Kode</ListTitle>
      <ListItem {...row} labels={labels} />
      <ListItem {...row} labels={labels} swipe="left" />
      <ListItem {...row} labels={labels} swipe="right" />
      <ListItemSkeleton />
    </div>
  )
}
