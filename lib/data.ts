import componentsJson from "@/data/components.json"
import figma from "@/data/figma.json"
import logoIndex from "@/data/logo-index.json"
import logos from "@/data/logos.json"
import meta from "@/data/token-meta.json"
import tokens from "@/data/tokens.json"

export type ComponentItem = {
  id: string
  name: string
  variants: number
  desc?: string
  props?: Record<string, string | string[]>
}

export type ComponentPage = { slug: string; title: string; items: ComponentItem[] }

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")

export const componentPages: ComponentPage[] = (componentsJson as unknown as { page: string; items: ComponentItem[] }[]).map(
  (p) => ({ slug: slugify(p.page), title: p.page, items: p.items })
)

export function figmaUrl(file: "tokens" | "kit" | "logos", nodeId: string) {
  return `https://www.figma.com/design/${figma[file]}/?node-id=${nodeId.replace(":", "-")}`
}

export { figma, logoIndex, logos, meta, tokens }
