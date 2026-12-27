import { Switch } from "@/components/houdini/switch"

export default function SwitchDemo() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Switch defaultChecked aria-label="On" />
      <Switch aria-label="Off" />
      <Switch size="16" defaultChecked aria-label="Small, on" />
      <Switch size="16" aria-label="Small, off" />
      <Switch disabled aria-label="Disabled, off" />
      <Switch disabled defaultChecked aria-label="Disabled, on" />
    </div>
  )
}
