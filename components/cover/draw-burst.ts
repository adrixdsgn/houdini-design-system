const clamp = (n: number) => Math.min(1, Math.max(0, n))
const lerp = (a: number, b: number, p: number) => a + (b - a) * p
/** Shoots out fast, then slows. */
const easeOut = (p: number) => 1 - (1 - p) ** 3
/** Damped spring: overshoots a little, then settles at 1. */
const spring = (p: number) => (p >= 1 ? 1 : 1 - Math.exp(-6 * p) * Math.cos(7.5 * p))

/** When the last beam has settled, in seconds. */
export const BEAM_SECONDS = 2

function geometry(W: number, H: number) {
  const k = Math.min(220, Math.max(120, Math.min(W * 0.27, H * 0.3))) / 260
  const cx = W / 2
  const bot = H - Math.max(36, H * 0.1)
  const P = (x: number, y: number) => [cx + (x - 500) * k, bot - (985 - y) * k]
  return { k, cx, P }
}

/**
 * Beam outlines and centre lines `t` seconds after the box opens.
 * A narrow column rises out of the box mouth first, then fans out to full width.
 */
export function beamPaths(W: number, H: number, t: number) {
  const { k, cx, P } = geometry(W, H)
  const base = [P(378, 764), P(438, 794), P(500, 825), P(562, 794), P(622, 764)]
  const top = [0.015, 0.27, 0.52, 0.78, 1.1].map((f) => f * W)

  const edges = base.map(([x, y], i) => {
    // The middle leads and the outer edges trail, so the front looks like a burst.
    const lag = Math.abs(i - 2) * 0.045
    const rise = easeOut(clamp((t - 0.18 - lag) / 0.7))
    const spread = spring(clamp((t - 0.42 - lag) / 1.4))
    const tx = lerp(x, top[i], spread)
    const ty = lerp(y, -130, rise)
    return {
      rise,
      b: [x, y],
      c1: [x + (x - cx) * 0.35 * spread, lerp(y, y - (y + 20) * 0.45, rise)],
      c2: [cx + (tx - cx) * 0.42, lerp(y, y * 0.24, rise)],
      t: [tx, ty],
    }
  })

  const pairs = edges.slice(1).map((r, i) => [edges[i], r])
  const beams = pairs.map(([l, r]) => {
    // Rounded tip while travelling; flattens as it arrives.
    const tip = [(l.t[0] + r.t[0]) / 2, (l.t[1] + r.t[1]) / 2 - 70 * k * (1 - Math.min(l.rise, r.rise))]
    return `M${l.b}C${l.c1} ${l.c2} ${l.t}Q${tip} ${r.t}C${r.c2} ${r.c1} ${r.b}Z`
  })
  const mids = pairs.map(([l, r]) => {
    const m = (key: "b" | "c1" | "c2" | "t") => [(l[key][0] + r[key][0]) / 2, (l[key][1] + r[key][1]) / 2]
    return `M${m("b")}C${m("c1")} ${m("c2")} ${m("t")}`
  })
  return { beams, mids }
}

/** Rainbow beams, stars and the Ajaib box, sized to the container. Ported from the HTML cover. */
export function burstSvg(W: number, H: number, mark: string) {
  const { k, P } = geometry(W, H)
  const colors = ["#1a6dff", "#76ad25", "#fd9e00", "#b755f0"]
  const paths = beamPaths(W, H, 0)
  const star = (x: number, y: number, s: number, d: number) =>
    `<g transform="translate(${x * W} ${y * H}) scale(${s})"><g class="spark" style="animation-delay:${d}s"><path fill="#e9f25a" stroke="#0b1236" stroke-width="2.5" stroke-linejoin="round" d="M0-22Q4-4 22 0Q4 4 0 22Q-4 4-22 0Q-4-4 0-22Z"/><path stroke="#0b1236" stroke-width="2" stroke-linecap="round" d="M-8 0h5M3 0h5M0-8v5M0 3v5"/></g></g>`
  const O = P(500, 780)
  const at = (deg: number, r: number) => [O[0] + Math.cos((deg * Math.PI) / 180) * r * k, O[1] + Math.sin((deg * Math.PI) / 180) * r * k]
  const rays = [[-172, 190, 250], [-156, 205, 245], [-138, 215, 285], [-42, 215, 285], [-24, 205, 245], [-8, 190, 250]]
    .map(([g, a, b], i) => `<path class="spark" style="animation-delay:${-i * 0.3}s" d="M${at(g, a)}L${at(g, b)}" stroke="${["#fff", "#e9f25a"][i % 2]}" stroke-width="5" stroke-linecap="round" fill="none"/>`)
    .join("")
  const bits = ([[-164, 300, "#ff4f5e"], [-148, 260, "#57e0cf"], [-120, 300, "#e9f25a"], [-62, 310, "#ff4f5e"], [-33, 265, "#57e0cf"], [-15, 305, "#e9f25a"], [8, 230, "#fff"], [172, 235, "#fff"]] as const)
    .map(([g, r, c], i) => {
      const [x, y] = at(g, r)
      return `<rect class="spark" style="animation-delay:${-i * 0.45}s" x="${x - 5}" y="${y - 5}" width="11" height="11" rx="${i % 3 ? 6 : 2}" fill="${c}" stroke="#0b1236" stroke-width="2"/>`
    })
    .join("")
  const V = (points: number[][]) => points.map(([x, y]) => P(x, y).join(",")).join(" L")
  const beams = colors
    .map((c, i) => `<path class="beam" d="${paths.beams[i]}" fill="${c}" stroke="#0b1236" stroke-width="4" stroke-linejoin="round"/><path class="flow" d="${paths.mids[i]}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="18 42" style="animation-delay:${-i * 0.4}s"/>`)
    .join("")

  return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">
<g>${beams}</g>
${star(0.27, 0.09, 1, 0)}${star(0.47, 0.27, 0.65, -0.8)}${star(0.745, 0.08, 1.05, -1.4)}${star(0.63, 0.38, 0.7, -0.4)}${star(0.42, 0.6, 0.4, -1.9)}${star(0.52, 0.77, 0.35, -1.1)}
${rays}${bits}<g class="box" stroke="#0b1236" stroke-width="5" stroke-linejoin="round"><path d="M${V([[370, 760], [500, 825], [500, 985], [370, 920]])}Z" fill="#2f6bff"/><path d="M${V([[500, 825], [630, 760], [630, 920], [500, 985]])}Z" fill="#fff"/><path fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" d="M${V([[386, 792], [386, 900]])}"/><image stroke="none" href="${mark}" width="92" height="92" transform="translate(${P(0, 0)}) scale(${k}) matrix(1 -.5 0 1 519 849)"/></g></svg>`
}
