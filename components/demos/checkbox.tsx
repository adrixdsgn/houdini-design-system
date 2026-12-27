import { Checkbox } from "@/components/houdini/checkbox"

export default function CheckboxDemo() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Checkbox defaultChecked aria-label="Selected" />
      <Checkbox checked="indeterminate" aria-label="Partially selected" />
      <Checkbox aria-label="Unselected" />
      <Checkbox defaultChecked disabled aria-label="Selected, disabled" />
      <Checkbox disabled aria-label="Unselected, disabled" />
      <label className="type-body-14-regular flex items-center gap-2">
        <Checkbox defaultChecked /> Checkbox with text
      </label>
    </div>
  )
}
