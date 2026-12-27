import { Bitcoin, ChartCandlestick, ChartPie, CircleDollarSign, Globe, House, Menu, Radio, ScanLine } from "lucide-react"

import { NavigationBar, NavigationItem } from "@/components/houdini/navigation-bar"

export default function NavigationBarDemo() {
  return (
    <div className="flex w-full max-w-[360px] flex-col gap-8">
      <NavigationBar defaultValue="home" aria-label="Blue App V2">
        <NavigationItem value="home" icon={<House />}>Beranda</NavigationItem>
        <NavigationItem value="invest" icon={<ChartCandlestick />}>Investasi</NavigationItem>
        <NavigationItem value="crypto" icon={<Bitcoin />}>Kripto</NavigationItem>
        <NavigationItem value="cash" icon={<CircleDollarSign />}>Cash</NavigationItem>
        <NavigationItem value="feed" icon={<Radio />}>Feed</NavigationItem>
        <NavigationItem value="portfolio" icon={<ChartPie />}>Portfolio</NavigationItem>
      </NavigationBar>
      <NavigationBar look="main" defaultValue="home" aria-label="Main App">
        <NavigationItem value="home" icon={<House />}>Beranda</NavigationItem>
        <NavigationItem value="market" icon={<Globe />}>Market</NavigationItem>
        <NavigationItem value="qris" icon={<ScanLine />} badge="BETA">QRIS</NavigationItem>
        <NavigationItem value="portfolio" icon={<ChartPie />}>Portfolio</NavigationItem>
        <NavigationItem value="menu" icon={<Menu />}>Menu</NavigationItem>
      </NavigationBar>
    </div>
  )
}
