import { AssetTicker } from "@/components/houdini/asset-ticker"

export default function AssetTickerDemo() {
  return (
    <div className="flex w-full max-w-[360px] flex-col gap-3">
      {(["blue", "yellow", "red", "neutral"] as const).map((variant) => (
        <AssetTicker key={variant} variant={variant} action="Pelajari">
          Mekanisme Call Auction berlaku untuk saham ini
        </AssetTicker>
      ))}
    </div>
  )
}
