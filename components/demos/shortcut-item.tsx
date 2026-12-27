import { ArrowLeftRight, Gift, QrCode, Wallet } from "lucide-react"

import { ShortcutItem } from "@/components/houdini/shortcut-item"

export default function ShortcutItemDemo() {
  return (
    <div className="flex gap-4">
      <ShortcutItem icon={<QrCode />} label="NEW">QRIS</ShortcutItem>
      <ShortcutItem icon={<Wallet />}>Top Up</ShortcutItem>
      <ShortcutItem icon={<ArrowLeftRight />}>Transfer</ShortcutItem>
      <ShortcutItem icon={<Gift />}>Hadiah</ShortcutItem>
    </div>
  )
}
