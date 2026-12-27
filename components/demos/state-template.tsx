import { ChevronLeft, CircleCheck, CircleX } from "lucide-react"

import { Button } from "@/components/houdini/button"
import { EmptyState } from "@/components/houdini/empty-state"
import { StatePage, StateSheet } from "@/components/houdini/state-template"
import { TopBar, TopBarAction } from "@/components/houdini/top-bar"

export default function StateTemplateDemo() {
  return (
    <div className="flex w-full flex-wrap items-end justify-center gap-6">
      <StatePage
        className="border border-hds-border-secondary"
        bar={<TopBar leading={<TopBarAction aria-label="Back"><ChevronLeft /></TopBarAction>} />}
      >
        <EmptyState
          illustration={<CircleX className="text-hds-status-error" strokeWidth={1} />}
          title="Gagal"
          description="Aset kamu dibatalkan"
          action={<Button variant="outline">Kembali</Button>}
        />
      </StatePage>
      <StateSheet className="border border-hds-border-secondary" action={<Button>Lihat Transaksi</Button>}>
        <EmptyState
          className="px-4"
          illustration={<CircleCheck className="text-hds-status-success" strokeWidth={1} />}
          title="Berhasil"
          description="Transaksi kamu sedang diproses"
        />
      </StateSheet>
    </div>
  )
}
