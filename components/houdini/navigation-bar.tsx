"use client"

import * as React from "react"
import { ToggleGroup } from "radix-ui"

import { cn } from "@/lib/utils"

/** Bottom navigation. "v2" is the Blue App V2 look (navy active item); "main" uses Ajaib blue. */
const NavContext = React.createContext<"v2" | "main">("v2")

function NavigationBar({
  className,
  look = "v2",
  value,
  defaultValue,
  onValueChange,
  children,
  ...props
}: Omit<React.ComponentProps<"nav">, "defaultValue" | "onChange"> & {
  look?: "v2" | "main"
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}) {
  const [internal, setInternal] = React.useState(defaultValue ?? "")
  const current = value ?? internal

  return (
    <NavContext.Provider value={look}>
      <nav data-slot="navigation-bar" className={cn("w-full max-w-[360px] bg-hds-surface-primary pb-3 shadow-hds-top-low", className)} {...props}>
        <ToggleGroup.Root
          type="single"
          className="flex w-full"
          value={current}
          onValueChange={(next) => {
            if (!next) return
            setInternal(next)
            onValueChange?.(next)
          }}
        >
          {children}
        </ToggleGroup.Root>
      </nav>
    </NavContext.Provider>
  )
}

function NavigationItem({
  className,
  icon,
  badge,
  children,
  ...props
}: React.ComponentProps<typeof ToggleGroup.Item> & { icon: React.ReactNode; badge?: React.ReactNode }) {
  const look = React.useContext(NavContext)
  return (
    <ToggleGroup.Item
      data-slot="navigation-item"
      className={cn(
        "type-metadata-12-regular group relative flex min-w-0 flex-1 cursor-pointer flex-col items-center gap-1 px-1 py-2 text-hds-text-tertiary outline-none focus-visible:bg-hds-interactive-selected data-[state=on]:font-bold [&_svg]:size-6",
        look === "v2" ? "data-[state=on]:text-hds-decorative-blue-pro" : "data-[state=on]:text-hds-interactive-enabled",
        className
      )}
      {...props}
    >
      {icon}
      <span className="w-full truncate">{children}</span>
      {badge && (
        <span className="absolute top-1 left-1/2 rounded-full bg-hds-market-red px-1 text-[6px] leading-2 font-bold text-hds-neutral-0">{badge}</span>
      )}
    </ToggleGroup.Item>
  )
}

export { NavigationBar, NavigationItem }
