"use client"

import * as React from "react"
import { ChevronLeft, X } from "lucide-react"
import { Dialog } from "radix-ui"

import { cn } from "@/lib/utils"

/** The sheet surface on its own, for inline or static use. */
function SheetSurface({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-surface"
      className={cn("flex w-full max-w-[360px] flex-col overflow-hidden rounded-t-[16px] bg-hds-surface-primary text-hds-text-primary", className)}
      {...props}
    />
  )
}

type SheetHeaderProps = Omit<React.ComponentProps<"div">, "title"> & {
  title?: React.ReactNode
  subtitle?: React.ReactNode
  grabber?: boolean
  border?: boolean
  onBack?: () => void
  close?: React.ReactNode
}

/** Figma "Sheet Header". Without a grabber it keeps the 8px spacer. */
function SheetHeader({ className, title, subtitle, grabber, border, onBack, close, ...props }: SheetHeaderProps) {
  return (
    <div data-slot="sheet-header" className={cn(border && "border-b border-hds-border-secondary", className)} {...props}>
      {grabber ? (
        <div className="flex h-5 items-center justify-center">
          <span className="h-1 w-20 rounded-full bg-hds-border-secondary" />
        </div>
      ) : (
        <div className="h-2" />
      )}
      {(title || close || onBack) && (
        <div className="flex gap-3 px-4 py-3">
          {onBack && (
            <button type="button" onClick={onBack} aria-label="Back" className="size-6 cursor-pointer">
              <ChevronLeft className="size-6" />
            </button>
          )}
          <div className="min-w-0 flex-1">
            {title && <p className="type-heading-20-bold">{title}</p>}
            {subtitle && <p className="type-metadata-12-regular text-hds-text-tertiary">{subtitle}</p>}
          </div>
          {close}
        </div>
      )}
    </div>
  )
}

function SheetBody({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sheet-body" className={cn("flex flex-col gap-4 overflow-y-auto p-4", className)} {...props} />
}

/** "Menu Bottom Sheet" row. */
function SheetMenuItem({
  className,
  icon,
  description,
  destructive,
  children,
  ...props
}: React.ComponentProps<"button"> & { icon?: React.ReactNode; description?: React.ReactNode; destructive?: boolean }) {
  return (
    <button
      type="button"
      data-slot="sheet-menu-item"
      className={cn(
        "flex w-full cursor-pointer items-center gap-3 border-b border-hds-border-secondary py-3 text-left outline-none last:border-b-0 focus-visible:bg-hds-interactive-selected [&_svg]:size-6 [&_svg]:shrink-0",
        destructive && "text-hds-interactive-critical",
        className
      )}
      {...props}
    >
      {icon}
      {description ? (
        <span className="flex flex-col gap-1">
          <span className="type-body-14-bold">{children}</span>
          <span className="type-body-14-regular text-hds-text-tertiary">{description}</span>
        </span>
      ) : (
        <span className="type-body-14-regular">{children}</span>
      )}
    </button>
  )
}

const BottomSheet = Dialog.Root
const BottomSheetTrigger = Dialog.Trigger
const BottomSheetClose = Dialog.Close

type BottomSheetContentProps = Omit<React.ComponentProps<typeof Dialog.Content>, "title"> &
  Pick<SheetHeaderProps, "title" | "subtitle" | "grabber" | "border" | "onBack"> & {
    /** "Tall" leaves 44px above the sheet */
    size?: "short" | "tall"
  }

function BottomSheetContent({ className, title, subtitle, grabber, border, onBack, size = "short", children, ...props }: BottomSheetContentProps) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-50 bg-hds-transparency-overlay data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
      <Dialog.Content
        aria-describedby={undefined}
        data-slot="bottom-sheet"
        className="fixed inset-x-0 bottom-0 z-50 mx-auto w-full max-w-[360px] outline-none data-[state=closed]:animate-out data-[state=closed]:slide-out-to-bottom data-[state=open]:animate-in data-[state=open]:slide-in-from-bottom"
        {...props}
      >
        <SheetSurface className={cn("max-h-[calc(100dvh-44px)]", size === "tall" && "h-[calc(100dvh-44px)]", className)}>
          <Dialog.Title className="sr-only">{title ?? "Bottom sheet"}</Dialog.Title>
          <SheetHeader
            title={title}
            subtitle={subtitle}
            grabber={grabber}
            border={border}
            onBack={onBack}
            close={
              <Dialog.Close aria-label="Close" className="size-6 cursor-pointer">
                <X className="size-6" />
              </Dialog.Close>
            }
          />
          {children}
        </SheetSurface>
      </Dialog.Content>
    </Dialog.Portal>
  )
}

export { BottomSheet, BottomSheetTrigger, BottomSheetClose, BottomSheetContent, SheetSurface, SheetHeader, SheetBody, SheetMenuItem }
