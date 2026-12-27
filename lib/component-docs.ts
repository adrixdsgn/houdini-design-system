import "server-only"

import { readFileSync } from "node:fs"
import { join } from "node:path"
import type { ComponentType } from "react"

import AlertDemo from "@/components/demos/alert"
import AssetTickerDemo from "@/components/demos/asset-ticker"
import ButtonDemo from "@/components/demos/button"
import CheckboxDemo from "@/components/demos/checkbox"
import CoachmarkDemo from "@/components/demos/coachmark"
import IconButtonDemo from "@/components/demos/icon-button"
import InformationBoxDemo from "@/components/demos/information-box"
import InputDemo from "@/components/demos/input"
import LabelDemo from "@/components/demos/label"
import PasswordInputDemo from "@/components/demos/password-input"
import PillsDemo from "@/components/demos/pills"
import RadioGroupDemo from "@/components/demos/radio-group"
import SpinnerDemo from "@/components/demos/spinner"
import StepperStatusDemo from "@/components/demos/stepper-status"
import SwitchDemo from "@/components/demos/switch"
import TabsDemo from "@/components/demos/tabs"
import { componentPages, type ComponentPage } from "@/lib/data"

export type Example = {
  /** Demo file in components/demos */
  demo: string
  /** Registry item in components/houdini */
  component: string
  title: string
  Demo: ComponentType
  /** Specs as documented in the source design system */
  specs: string
}

const ex = (demo: string, component: string, title: string, Demo: ComponentType, specs: string): Example => ({
  demo,
  component,
  title,
  Demo,
  specs,
})

/** Keyed by Figma page slug. Pages without an entry are documented from Figma only. */
const examples: Record<string, Example[]> = {
  "button-label": [
    ex("button", "button", "Button", ButtonDemo, "Heights 48 / 40 / 32px. Label 18 / 16 / 14px Bold. Padding 12px, gap 8px, radius 4px."),
  ],
  "button-icon-only": [
    ex("icon-button", "button", "Icon button", IconButtonDemo, "Square 48 / 40 / 32px, radius 4px, 24px icon at 48px."),
  ],
  input: [
    ex("input", "input", "Single line", InputDemo, "Field 40 / 32px, padding 12/16, radius 4px. Border BorderTertiary, error uses BorderCritical. Title 16px Bold, text 14px Regular."),
    ex("password-input", "password-input", "Password", PasswordInputDemo, "The input is masked by default."),
  ],
  controls: [
    ex("checkbox", "checkbox", "Checkbox", CheckboxDemo, "18px box, radius 2px."),
    ex("radio-group", "radio-group", "Radio", RadioGroupDemo, "20px control in a 24px box."),
    ex("switch", "switch", "Toggle switch", SwitchDemo, "36×20 and 28×16."),
  ],
  pills: [ex("pills", "pills", "Pills", PillsDemo, "Heights 36 / 34 / 26px, radius 8px. Selected fill InteractiveSelected with BorderSelected.")],
  tabs: [ex("tabs", "tabs", "Tabs", TabsDemo, "Item height 40px, 14px Bold, 4px highlight.")],
  "information-box": [
    ex("information-box", "information-box", "Information box", InformationBoxDemo, "Width 328px, padding 12px, radius 12px, 1px border. Title 14px Bold, description 12px Regular."),
  ],
  alert: [ex("alert", "alert", "Alert", AlertDemo, "328×44, padding 12px, radius 12px. Appears for about 5 seconds near the bottom of the screen.")],
  ticker: [ex("asset-ticker", "asset-ticker", "Asset ticker", AssetTickerDemo, "360×52 full width, padding 8/16, 12px Bold. Sits above a docked button.")],
  label: [ex("label", "label", "Label", LabelDemo, "Height 16px, padding 0/4, radius 4px, 10px Bold.")],
  stepper: [ex("stepper-status", "stepper-status", "Stepper status", StepperStatusDemo, "13px dot.")],
  loading: [ex("spinner", "spinner", "Spinner", SpinnerDemo, "Small 16px, large 48px.")],
  coachmark: [ex("coachmark", "coachmark", "Coachmark", CoachmarkDemo, "328px wide, padding 16px, radius 8px, pointer top or bottom.")],
}

export function getExamples(slug: string) {
  return examples[slug] ?? []
}

export function hasExamples(page: ComponentPage) {
  return page.slug in examples
}

export function readSource(dir: "demos" | "houdini", name: string) {
  // Read the real files so the docs can never drift from the code.
  return readFileSync(join(process.cwd(), "components", dir, `${name}.tsx`), "utf8")
}

export const implementedCount = componentPages.filter(hasExamples).length
