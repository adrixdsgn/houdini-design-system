/* eslint-disable @next/next/no-img-element */
import { cn } from "@/lib/utils"

const MARK = "h-9 w-9 object-contain"

/** The Houdini logo lockup. `onDark` is for surfaces that stay dark in both themes. */
export function Brand({ onDark, className }: { onDark?: boolean; className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5 text-[22px] font-black whitespace-nowrap", className)}>
      {!onDark && <img src="/logos/icon-logo-color-blue.svg" alt="" className={cn(MARK, "dark:hidden")} />}
      <img src="/logos/icon-logo-color-white.svg" alt="" className={cn(MARK, !onDark && "hidden dark:block")} />
      Houdini
      <small className="rounded-full border border-current/40 px-2 text-[11px] leading-4 font-bold tracking-[.08em] uppercase">Beta</small>
    </span>
  )
}
