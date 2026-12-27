import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Avatar as AvatarPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

// Figma keeps these colours the same in light and dark, so they use the palette, not semantic tokens.
const avatarVariants = cva("relative inline-flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full", {
  variants: {
    variant: {
      initial: "bg-hds-ajaib-blue-6 text-hds-neutral-0",
      main: "bg-hds-ajaib-blue-6 text-hds-ajaib-blue-4",
      banking: "bg-hds-regal-blue-6 text-hds-regal-blue-4",
      crypto: "bg-hds-purple-6 text-hds-purple-3",
      premium: "bg-hds-neutral-8 text-hds-neutral-5",
    },
  },
  defaultVariants: { variant: "main" },
})

type AvatarProps = React.ComponentProps<typeof AvatarPrimitive.Root> &
  VariantProps<typeof avatarVariants> & {
    src?: string
    alt?: string
    /** Shown with variant="initial" */
    initial?: string
  }

function Avatar({ className, variant, src, alt = "", initial, ...props }: AvatarProps) {
  return (
    <AvatarPrimitive.Root data-slot="avatar" className={cn(avatarVariants({ variant }), className)} {...props}>
      {src && <AvatarPrimitive.Image src={src} alt={alt} className="size-full object-cover" />}
      <AvatarPrimitive.Fallback className="type-subheader-18-bold flex size-full items-center justify-center">
        {variant === "initial" ? (
          initial?.slice(0, 1).toUpperCase()
        ) : (
          <svg viewBox="0 0 40 40" fill="currentColor" aria-hidden className="size-full">
            <circle cx="20" cy="16" r="7" />
            <path d="M5 40a15 15 0 0 1 30 0Z" />
          </svg>
        )}
      </AvatarPrimitive.Fallback>
    </AvatarPrimitive.Root>
  )
}

export { Avatar, avatarVariants }
