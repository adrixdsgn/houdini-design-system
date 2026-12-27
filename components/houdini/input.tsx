"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type InputProps = Omit<React.ComponentProps<"input">, "size"> & {
  title?: string
  hint?: string
  error?: boolean
  size?: "40" | "32"
  leading?: React.ReactNode
  trailing?: React.ReactNode
}

function Input({ title, hint, error, size = "40", leading, trailing, id, className, ...props }: InputProps) {
  const generated = React.useId()
  const inputId = id ?? generated
  const hintId = hint ? `${inputId}-hint` : undefined

  return (
    <div data-slot="input-field" className={cn("flex w-full flex-col gap-2", className)}>
      {title && (
        <label htmlFor={inputId} className="type-body-16-bold text-hds-text-secondary">
          {title}
        </label>
      )}
      <div
        className={cn(
          "flex items-center gap-2 rounded-[4px] border border-hds-border-tertiary bg-hds-background-primary px-4 text-hds-text-subdued focus-within:border-hds-border-selected has-disabled:bg-hds-surface-secondary",
          size === "40" ? "h-10" : "h-8",
          error && "border-hds-border-critical focus-within:border-hds-border-critical"
        )}
      >
        {leading}
        <input
          id={inputId}
          aria-invalid={error || undefined}
          aria-describedby={hintId}
          className="type-body-14-regular h-full min-w-0 flex-1 bg-transparent text-hds-text-primary outline-none placeholder:text-hds-text-subdued disabled:text-hds-text-subdued"
          {...props}
        />
        {trailing}
      </div>
      {hint && (
        <p id={hintId} className={cn("type-metadata-12-regular", error ? "text-hds-text-critical" : "text-hds-text-tertiary")}>
          {hint}
        </p>
      )}
    </div>
  )
}

export { Input, type InputProps }
