"use client"

import * as React from "react"
import { Slider as SliderPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

const TONES = {
  blue: { track: "bg-hds-decorative-blue-variant", range: "bg-hds-interactive-enabled" },
  yellow: { track: "bg-hds-decorative-yellow-variant", range: "bg-hds-decorative-yellow" },
  coin: { track: "bg-hds-decorative-blue-variant", range: "bg-hds-interactive-purple-enabled" },
}

type SliderProps = React.ComponentProps<typeof SliderPrimitive.Root> & {
  /** "blue" and "yellow" are Stock Slider styles; "coin" is Coin Slider with 25% steps marked. */
  tone?: keyof typeof TONES
}

function Slider({ className, tone = "blue", value, defaultValue, onValueChange, min = 0, max = 100, disabled, ...props }: SliderProps) {
  const [internal, setInternal] = React.useState(defaultValue ?? [min])
  const current = value ?? internal
  const percent = ((current[0] - min) / (max - min)) * 100
  const { track, range } = TONES[tone]

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      className={cn("relative flex h-5 w-full max-w-[304px] touch-none items-center select-none", className)}
      value={current}
      onValueChange={(next) => {
        setInternal(next)
        onValueChange?.(next)
      }}
      min={min}
      max={max}
      disabled={disabled}
      {...props}
    >
      <SliderPrimitive.Track className={cn("relative h-1 grow", disabled ? "bg-hds-interactive-disabled" : track)}>
        <SliderPrimitive.Range className={cn("absolute h-full", disabled ? "bg-hds-interactive-disabled" : range)} />
      </SliderPrimitive.Track>
      {tone === "coin" ? (
        <span aria-hidden className="pointer-events-none absolute inset-x-0 flex justify-between">
          {[0, 25, 50, 75, 100].map((mark) => (
            <span
              key={mark}
              className={cn("size-2 rounded-full", disabled ? "bg-hds-interactive-disabled" : mark <= percent && percent > 0 ? range : track)}
            />
          ))}
        </span>
      ) : (
        <span aria-hidden className="pointer-events-none absolute inset-x-0 flex justify-between">
          {[0, 1].map((end) => (
            <span key={end} className="h-3 w-px bg-hds-text-tertiary" />
          ))}
        </span>
      )}
      <SliderPrimitive.Thumb
        aria-label="Value"
        className="relative block size-5 cursor-grab rounded-full border border-hds-border-secondary bg-hds-neutral-0 shadow-hds-bottom-low outline-none focus-visible:ring-3 focus-visible:ring-hds-border-info data-disabled:cursor-not-allowed data-disabled:bg-hds-interactive-disabled-subdued data-disabled:shadow-none"
      />
    </SliderPrimitive.Root>
  )
}

export { Slider }
