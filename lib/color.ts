export type ColorStyle = { n: string; h: string; a: number; d: string }

export const kebab = (s: string) =>
  s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "").toLowerCase()

export const hexValue = (c: ColorStyle) =>
  c.a < 1 ? c.h + Math.round(c.a * 255).toString(16).padStart(2, "0").toUpperCase() : c.h

/** Must match the naming in scripts/build-tokens.mjs. */
export function cssVar(c: ColorStyle) {
  const [root, group, name] = c.n.split("/")
  if (root === "Palettes") return `--hds-${kebab(name)}`
  if (root === "Brand") return `--hds-brand-${kebab(group.split("::")[0])}`
  const prefix = kebab(group.replace(" Color", ""))
  const leaf = kebab(name)
  return `--hds-${leaf.startsWith(prefix) ? leaf : `${prefix}-${leaf}`}`
}

/** The palette token a semantic style points at, from its Figma description. */
export const alias = (c: ColorStyle) => (c.d.split("::")[0] || "").split(":")[0].trim()

export function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contrast(a: string, b: string) {
  const x = luminance(a)
  const y = luminance(b)
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}
