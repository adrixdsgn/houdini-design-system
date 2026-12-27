import { Bell, ChevronLeft, Search, Star } from "lucide-react"

import { Input } from "@/components/houdini/input"
import { TopBar, TopBarAction } from "@/components/houdini/top-bar"

export default function TopBarDemo() {
  const back = <TopBarAction aria-label="Back"><ChevronLeft /></TopBarAction>

  return (
    <div className="flex w-full max-w-[360px] flex-col gap-4">
      <TopBar overflow title="Title" />
      <TopBar
        leading={back}
        title="Title"
        subtitle="Sub title"
        actions={<TopBarAction aria-label="Watchlist"><Star /></TopBarAction>}
      />
      {(["blue", "crypto", "prime"] as const).map((color) => (
        <TopBar key={color} color={color} leading={back} title="Title" />
      ))}
      {/* Search Top Bar */}
      <TopBar actions={<TopBarAction aria-label="Notifications" notify><Bell /></TopBarAction>}>
        <div className="min-w-0 flex-1 px-2">
          <Input aria-label="Search" placeholder="Masukkan kata kunci" leading={<Search className="size-5" />} />
        </div>
      </TopBar>
    </div>
  )
}
