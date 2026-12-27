"use client"

import * as React from "react"
import { Eye, EyeOff } from "lucide-react"

import { Input, type InputProps } from "@/components/houdini/input"

/** Masked by default, as specified in Figma. */
function PasswordInput(props: Omit<InputProps, "type" | "trailing">) {
  const [visible, setVisible] = React.useState(false)
  const Icon = visible ? Eye : EyeOff

  return (
    <Input
      {...props}
      type={visible ? "text" : "password"}
      trailing={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          disabled={props.disabled}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          className="cursor-pointer text-hds-text-tertiary disabled:text-hds-text-subdued"
        >
          <Icon className="size-5" />
        </button>
      }
    />
  )
}

export { PasswordInput }
