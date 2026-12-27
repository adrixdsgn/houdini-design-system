"use client"

import * as React from "react"

import { Button } from "@/components/houdini/button"
import { Pagination, ScrollingIndicator } from "@/components/houdini/carousel-indicator"

const positions = ["left", "center", "right"] as const

export default function CarouselIndicatorDemo() {
  const [slide, setSlide] = React.useState(0)

  return (
    <div className="flex flex-col items-center gap-5">
      <Pagination count={6} current={slide} />
      <ScrollingIndicator position={positions[Math.floor(slide / 2)]} />
      <Button variant="neutral" size="32" onClick={() => setSlide((s) => (s + 1) % 6)}>Next slide</Button>
    </div>
  )
}
