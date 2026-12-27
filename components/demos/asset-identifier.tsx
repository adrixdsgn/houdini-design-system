import { AssetIdentifier } from "@/components/houdini/asset-identifier"
import { Badge } from "@/components/houdini/badge"
import { Label } from "@/components/houdini/label"

export default function AssetIdentifierDemo() {
  const badges = (
    <>
      <Badge variant="notation">B</Badge>
      <Badge variant="notation">M</Badge>
      <span className="type-metadata-12-bold text-hds-status-warning">+1</span>
      <Label variant="ajaib-blue">Hadiah</Label>
    </>
  )

  return (
    <div className="flex w-full max-w-[300px] flex-col gap-4">
      <AssetIdentifier code="BBCA" name="Bank Central Asia Tbk." />
      <AssetIdentifier code="BBCA" name="Bank Central Asia Tbk." badges={badges} />
      <AssetIdentifier code="META" name="Meta Platforms Inc." logoSize="small" />
      <AssetIdentifier code="BTC/IDR" name="Bitcoin" logoSize="small" />
    </div>
  )
}
