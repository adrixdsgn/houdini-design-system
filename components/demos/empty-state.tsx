import { Button } from "@/components/houdini/button"
import { EmptyState } from "@/components/houdini/empty-state"

/** Stand-in: the Figma "Montase" illustrations are not part of this repo. */
const illustration = (
  <div className="type-metadata-12-regular flex items-center justify-center rounded-[12px] border border-dashed border-hds-border-tertiary text-hds-text-tertiary">
    Illustration
  </div>
)

export default function EmptyStateDemo() {
  return (
    <div className="flex w-full flex-wrap items-start justify-center gap-10">
      <EmptyState
        illustration={illustration}
        title="Kamu belum memiliki saham"
        description="Segera lakukan pembelian saham pertamamu"
        action={<Button>Action</Button>}
      />
      <EmptyState
        type="card"
        className="rounded-[12px] border border-hds-border-secondary py-4"
        illustration={illustration}
        title="Kamu belum memiliki saham"
        description="Segera lakukan pembelian saham pertamamu"
        action={<Button size="40">Action</Button>}
      />
    </div>
  )
}
