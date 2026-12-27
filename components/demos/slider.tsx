import { Slider } from "@/components/houdini/slider"

export default function SliderDemo() {
  return (
    <div className="flex w-full max-w-[304px] flex-col gap-5">
      <Slider defaultValue={[10]} />
      <Slider tone="yellow" defaultValue={[65]} />
      <Slider tone="coin" defaultValue={[50]} />
      <Slider disabled />
      <Slider tone="coin" disabled />
    </div>
  )
}
