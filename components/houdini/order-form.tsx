"use client"

import * as React from "react"
import { ChevronDown, Info, Minus, Plus } from "lucide-react"
import { RadioGroup } from "radix-ui"

import { cn } from "@/lib/utils"

function OrderForm({ className, ...props }: React.ComponentProps<"form">) {
  return (
    <form
      data-slot="order-form"
      className={cn("flex w-full max-w-[328px] flex-col gap-3 rounded-[12px] border border-hds-border-secondary bg-hds-surface-primary p-3 text-hds-text-primary", className)}
      {...props}
    />
  )
}

function ProductTypes({ className, ...props }: React.ComponentProps<typeof RadioGroup.Root>) {
  return <RadioGroup.Root data-slot="product-types" className={cn("grid grid-cols-2 gap-1", className)} {...props} />
}

function ProductType({
  className,
  title,
  badges,
  children,
  ...props
}: Omit<React.ComponentProps<typeof RadioGroup.Item>, "title"> & { title: React.ReactNode; badges?: React.ReactNode }) {
  return (
    <RadioGroup.Item
      data-slot="product-type"
      className={cn(
        "flex cursor-pointer flex-col gap-1 rounded-[8px] border border-transparent bg-hds-surface-secondary p-2 text-left outline-none focus-visible:ring-3 focus-visible:ring-hds-border-info data-[state=checked]:border-hds-interactive-hover data-[state=checked]:bg-hds-interactive-selected",
        className
      )}
      {...props}
    >
      <span className="type-metadata-12-bold flex items-center gap-0.5">
        <span className="mr-0.5">{title}</span>
        {badges}
      </span>
      <span className="type-metadata-12-bold truncate">{children}</span>
    </RadioGroup.Item>
  )
}

/** 110px label column with the control beside it. */
function OrderRow({ className, label, children, ...props }: React.ComponentProps<"div"> & { label: React.ReactNode }) {
  return (
    <div data-slot="order-row" className={cn("flex items-center gap-1", className)} {...props}>
      <span className="type-body-14-regular w-[110px] shrink-0">{label}</span>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  )
}

/** 32px −/value/+ field. */
function OrderStepper({
  className,
  value,
  onValueChange,
  step = 1,
  min = 0,
  format = String,
  label,
  ...props
}: Omit<React.ComponentProps<"div">, "onChange"> & {
  value: number
  onValueChange: (value: number) => void
  step?: number
  min?: number
  format?: (value: number) => string
  label: string
}) {
  return (
    <div
      data-slot="order-stepper"
      role="group"
      aria-label={label}
      className={cn("flex h-8 items-center gap-2 rounded-[4px] border border-hds-border-tertiary bg-hds-background-primary px-4", className)}
      {...props}
    >
      <button type="button" aria-label={`Decrease ${label}`} className="cursor-pointer disabled:text-hds-interactive-disabled" disabled={value <= min} onClick={() => onValueChange(Math.max(min, value - step))}>
        <Minus className="size-5" />
      </button>
      <output className="type-body-14-regular flex-1 text-center">{format(value)}</output>
      <button type="button" aria-label={`Increase ${label}`} className="cursor-pointer" onClick={() => onValueChange(value + step)}>
        <Plus className="size-5" />
      </button>
    </div>
  )
}

function OrderDivider() {
  return <hr className="border-hds-border-secondary" />
}

/** "Pengaturan transaksi lainnya" row. */
function OrderMore({ className, children, ...props }: React.ComponentProps<"button">) {
  return (
    <button type="button" data-slot="order-more" className={cn("type-metadata-12-regular flex h-5 cursor-pointer items-center gap-1 text-left text-hds-text-tertiary", className)} {...props}>
      <span className="flex-1">{children}</span>
      <ChevronDown className="size-5" />
    </button>
  )
}

/** Header of the "Stop Loss/Take Profit" card. Pass a Switch as `control`. */
function StrategyHeader({ className, control, children, ...props }: React.ComponentProps<"div"> & { control: React.ReactNode }) {
  return (
    <div data-slot="strategy-header" className={cn("flex items-center gap-1", className)} {...props}>
      <span className="type-body-14-bold">{children}</span>
      <Info className="size-4 text-hds-interactive-enabled" />
      <span className="ml-auto flex">{control}</span>
    </div>
  )
}

export { OrderForm, ProductTypes, ProductType, OrderRow, OrderStepper, OrderDivider, OrderMore, StrategyHeader }
