"use client"

import { Star, Trash2, X } from "lucide-react"

import {
  BottomSheet,
  BottomSheetClose,
  BottomSheetContent,
  BottomSheetTrigger,
  SheetBody,
  SheetHeader,
  SheetMenuItem,
  SheetSurface,
} from "@/components/houdini/bottom-sheet"
import { Button } from "@/components/houdini/button"

export default function BottomSheetDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <SheetSurface className="border border-hds-border-secondary">
        <SheetHeader title="Menu" grabber close={<X className="size-6" />} />
        <SheetBody className="gap-0">
          <SheetMenuItem icon={<Star />}>Item 1</SheetMenuItem>
          <SheetMenuItem description="Use this paragraph to describe the item menu, maximum 2 lines.">Item 2</SheetMenuItem>
          <SheetMenuItem icon={<Trash2 />} destructive>Item 3</SheetMenuItem>
        </SheetBody>
      </SheetSurface>

      <BottomSheet>
        <BottomSheetTrigger asChild>
          <Button variant="outline" size="40">Open sheet</Button>
        </BottomSheetTrigger>
        <BottomSheetContent title="Title" subtitle="Sub title" grabber>
          <SheetBody>
            <p className="type-body-14-regular">Kamu bisa lihat proses penjualan di halaman transaksi.</p>
            <div className="flex gap-3">
              <BottomSheetClose asChild><Button variant="outline" className="flex-1">Tidak</Button></BottomSheetClose>
              <BottomSheetClose asChild><Button className="flex-1">Ya</Button></BottomSheetClose>
            </div>
          </SheetBody>
        </BottomSheetContent>
      </BottomSheet>
    </div>
  )
}
