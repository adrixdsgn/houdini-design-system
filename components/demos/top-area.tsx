"use client"

import { ChevronLeft, Search, Star, Zap } from "lucide-react"

import { AssetIdentifier, PriceChange } from "@/components/houdini/asset-identifier"
import { Label } from "@/components/houdini/label"
import { Tabs, TabsList, TabsTrigger } from "@/components/houdini/tabs"
import { TopArea, TopAreaOverview } from "@/components/houdini/top-area"
import { TopBar, TopBarAction } from "@/components/houdini/top-bar"

export default function TopAreaDemo() {
  return (
    <Tabs defaultValue="Ringkasan" className="max-w-[360px]">
      <TopArea
        bar={
          <TopBar
            leading={<TopBarAction aria-label="Back"><ChevronLeft /></TopBarAction>}
            actions={
              <>
                <TopBarAction aria-label="Search"><Search /></TopBarAction>
                <TopBarAction aria-label="Watchlist"><Star /></TopBarAction>
              </>
            }
          />
        }
        identifier={<AssetIdentifier code="BBCA" name="Bank Central Asia Tbk." />}
        price="9.430"
        change={<PriceChange direction="up">100 (+9,99%)</PriceChange>}
        labels={
          <>
            <Label variant="yellow"><Zap />DT 10x</Label>
            <Label variant="blue"><Zap />TL 5x</Label>
            <Label variant="slate-gray"><Zap />MT 5x</Label>
          </>
        }
        overview={<TopAreaOverview items={[["O", "14.525"], ["H", "14.525"], ["L", "13.975"], ["C", "14.525"]]} />}
        tabs={
          <TabsList scrollable className="[scrollbar-width:none]">
            {["Ringkasan", "Feed", "Berita", "Key Statistics", "Broker Summary"].map((tab) => (
              <TabsTrigger key={tab} value={tab}>{tab}</TabsTrigger>
            ))}
          </TabsList>
        }
      />
    </Tabs>
  )
}
