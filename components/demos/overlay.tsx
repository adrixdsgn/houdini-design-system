import { Overlay } from "@/components/houdini/overlay"

export default function OverlayDemo() {
  return (
    <div className="relative h-60 w-[280px] overflow-hidden rounded-lg border border-hds-border-secondary p-4">
      <p className="type-body-16-bold">Screen content</p>
      <p className="type-body-14-regular text-hds-text-tertiary">The overlay dims everything under a sheet.</p>
      <Overlay className="top-24" />
    </div>
  )
}
