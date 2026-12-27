import "server-only"

import { readFileSync } from "node:fs"
import { join } from "node:path"
import type { ComponentType } from "react"

import AlertDemo from "@/components/demos/alert"
import AssetCardDemo from "@/components/demos/asset-card"
import AssetIdentifierDemo from "@/components/demos/asset-identifier"
import AssetTickerDemo from "@/components/demos/asset-ticker"
import AvatarDemo from "@/components/demos/avatar"
import BadgeDemo from "@/components/demos/badge"
import BeardDemo from "@/components/demos/beard"
import BottomSheetDemo from "@/components/demos/bottom-sheet"
import ButtonDemo from "@/components/demos/button"
import CarouselIndicatorDemo from "@/components/demos/carousel-indicator"
import CheckboxDemo from "@/components/demos/checkbox"
import CoachmarkDemo from "@/components/demos/coachmark"
import DockedButtonDemo from "@/components/demos/docked-button"
import EmptyStateDemo from "@/components/demos/empty-state"
import IconButtonDemo from "@/components/demos/icon-button"
import InformationBoxDemo from "@/components/demos/information-box"
import InputDemo from "@/components/demos/input"
import LabelDemo from "@/components/demos/label"
import ListItemDemo from "@/components/demos/list-item"
import NavigationBarDemo from "@/components/demos/navigation-bar"
import OrderFormDemo from "@/components/demos/order-form"
import OverlayDemo from "@/components/demos/overlay"
import PasswordInputDemo from "@/components/demos/password-input"
import PillsDemo from "@/components/demos/pills"
import RadioGroupDemo from "@/components/demos/radio-group"
import ShortcutItemDemo from "@/components/demos/shortcut-item"
import SliderDemo from "@/components/demos/slider"
import SpinnerDemo from "@/components/demos/spinner"
import StateTemplateDemo from "@/components/demos/state-template"
import StepperStatusDemo from "@/components/demos/stepper-status"
import SwitchDemo from "@/components/demos/switch"
import TabsDemo from "@/components/demos/tabs"
import TopAreaDemo from "@/components/demos/top-area"
import TopBarDemo from "@/components/demos/top-bar"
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
  avatar: [ex("avatar", "avatar", "Avatar", AvatarDemo, "40px circle. Initial 18px Bold.")],
  badge: [ex("badge", "badge", "Badge", BadgeDemo, "Heights 16 to 24px, radius 4px (12px for Prime and order badges).")],
  overlay: [ex("overlay", "overlay", "Overlay", OverlayDemo, "Neutral 9 at 60%.")],
  "bottom-sheet": [ex("bottom-sheet", "bottom-sheet", "Bottom Sheet", BottomSheetDemo, "360px wide, top radius 16px, header title 20px Bold, content padding 16px.")],
  "slider-new": [ex("slider", "slider", "Slider", SliderDemo, "20px high, 4px track, 20px thumb.")],
  "global-identifier": [ex("asset-identifier", "asset-identifier", "Asset Identifier", AssetIdentifierDemo, "Logo 40 / 32px, gap 8px, code 14px Bold, name 12px Regular.")],
  list: [ex("list-item", "list-item", "List Item", ListItemDemo, "328px wide, padding 12px vertical, 80px swipe action.")],
  "empty-state": [ex("empty-state", "empty-state", "Empty State", EmptyStateDemo, "Illustration 300×200 in screen, 240×160 in card, gap 16px.")],
  "top-bars": [ex("top-bar", "top-bar", "Top Bar", TopBarDemo, "360×52, title 18px Bold, 40px actions.")],
  "carousel-indicator": [ex("carousel-indicator", "carousel-indicator", "Carousel Indicator", CarouselIndicatorDemo, "Bars 16×2, gap 4px. Scrolling track 48×4.")],
  "navigation-bars": [ex("navigation-bar", "navigation-bar", "Navigation Bar", NavigationBarDemo, "360×74, 24px icons, 12px labels.")],
  beard: [ex("beard", "beard", "Beard", BeardDemo, "328×32, padding 12px, radius 12px on the outer corners.")],
  shortcut: [ex("shortcut-item", "shortcut-item", "Shortcut Item", ShortcutItemDemo, "32px icon circle, 10px Bold name.")],
  toparea: [ex("top-area", "top-area", "Top Area", TopAreaDemo, "Top bar, identifier and price, overview strip 32px, tabs.")],
  assetcard: [ex("asset-card", "asset-card", "Asset Card", AssetCardDemo, "328px wide, padding 12px, radius 12px.")],
  buttontemplate: [ex("docked-button", "docked-button", "Docked Button", DockedButtonDemo, "360px wide, padding 16px. Gap 12px side by side, 8px stacked.")],
  orderform: [ex("order-form", "order-form", "Order Form", OrderFormDemo, "328px wide, padding 12px, radius 12px, 32px fields.")],
  technicalstatetemplate: [ex("state-template", "state-template", "State Template", StateTemplateDemo, "360×800 page; sheet with 16px top radius.")],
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
