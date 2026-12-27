/* eslint-disable @next/next/no-img-element */
"use client"

import * as React from "react"
import Link from "next/link"

import assets from "./assets.json"
import { BEAM_SECONDS, beamPaths, burstSvg } from "./draw-burst"

const ARROW = "M3 3L21 10.5L13 13L10.5 21Z"

/** The arrow sits at the top left of its label. */
function Cursor({ className, label, outline }: { className: string; label: string; outline?: boolean }) {
  return (
    <span className={`cur ${className}`} aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d={ARROW} fill={outline ? "none" : "currentColor"} stroke={outline ? "currentColor" : undefined} strokeWidth={outline ? 1.6 : undefined} />
      </svg>
      <b>{label}</b>
    </span>
  )
}

export function Hero({ mark }: { mark: string }) {
  const burstRef = React.useRef<HTMLDivElement>(null)
  const beamsRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const burst = burstRef.current!
    const beams = beamsRef.current!

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let start: number | null = null
    let frame = 0

    const elapsed = () => (still ? BEAM_SECONDS : start === null ? 0 : (performance.now() - start) / 1000)

    const paint = () => {
      const paths = beamPaths(burst.clientWidth, burst.clientHeight, elapsed())
      beams.querySelectorAll(".beam").forEach((el, i) => el.setAttribute("d", paths.beams[i]))
      beams.querySelectorAll(".flow").forEach((el, i) => el.setAttribute("d", paths.mids[i]))
    }
    const tick = () => {
      paint()
      if (elapsed() < BEAM_SECONDS) frame = requestAnimationFrame(tick)
    }
    const play = () => {
      if (start !== null) return
      start = performance.now()
      burst.classList.add("play")
      tick()
    }
    const reset = () => {
      cancelAnimationFrame(frame)
      start = null
      burst.classList.remove("play")
      paint()
    }

    const layout = () => {
      const W = burst.clientWidth
      const H = burst.clientHeight
      if (!W || !H) return
      beams.innerHTML = burstSvg(W, H, mark)
      paint()
      // Each asset flies out of the box, so measure its offset from the box.
      const k = Math.min(220, Math.max(120, Math.min(W * 0.27, H * 0.3))) / 260
      burst.querySelectorAll<HTMLElement>(".as").forEach((el) => {
        const w = el.offsetWidth
        el.style.setProperty("--dx", `${W / 2 - (el.offsetLeft + w / 2)}px`)
        el.style.setProperty("--dy", `${H - Math.max(36, H * 0.1) - 175 * k - (el.offsetTop + w / 2)}px`)
      })
    }
    const resize = new ResizeObserver(layout)
    resize.observe(burst)
    const visible = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio > 0.3) play()
        else if (!e.isIntersecting) reset()
      },
      { threshold: [0, 0.35] }
    )
    visible.observe(burst)

    return () => {
      resize.disconnect()
      visible.disconnect()
      cancelAnimationFrame(frame)
      burst.classList.remove("play")
    }
  }, [mark])

  return (
    <main
      className="hero"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`)
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`)
      }}
    >
      <div className="copy">
        <div className="head">
          <h1>
            <span className="word">
              Houdini
              <Cursor className="r" label="Ajaib" outline />
            </span>
            <br />
            Design
            <br />
            <em>System.</em>
          </h1>
          <span className="cur a" aria-hidden="true">
            <b>Designer</b>
            <svg viewBox="0 0 24 24"><path d={ARROW} fill="currentColor" /></svg>
          </span>
          <span className="cur e" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d={ARROW} fill="currentColor" /></svg>
            <b>Engineer</b>
          </span>
        </div>
        <p className="lead">Color, type, spacing, components and logos in one place, so design and engineering build from the same source.</p>
        <div className="cta">
          <Link className="w" href="/overview">Get started</Link>
          <Link className="o" href="/components">Browse components</Link>
        </div>
      </div>
      <div
        ref={burstRef}
        className="burst"
        role="img"
        aria-label="An Ajaib box releasing a rainbow with saham (a BIRD blue chip), saham AS, US dollar, rupiah, reksa dana, Bitcoin, nabung, obligasi and gold bars"
      >
        <div ref={beamsRef} className="beams" />
        {assets.map((a) => (
          <img
            key={a.src}
            className="as"
            alt=""
            src={a.src}
            style={{ left: `${a.left}%`, top: `${a.top}%`, width: `${a.width}%`, "--r": `${a.rotate}deg`, "--d": `${a.delay}s` } as React.CSSProperties}
          />
        ))}
      </div>
    </main>
  )
}
