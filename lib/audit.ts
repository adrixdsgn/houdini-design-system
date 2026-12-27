import { alias, contrast, type ColorStyle } from "@/lib/color"
import { tokens } from "@/lib/data"

type Issue = [subject: string, text: string]

export function audit(): { title: string; issues: Issue[] }[] {
  const colors: ColorStyle[] = tokens.color
  const palette = Object.fromEntries(
    colors.filter((c) => c.n.startsWith("Palettes/")).map((c) => [c.n.split("/")[2].toLowerCase(), c.h])
  )
  const semantic = colors.filter((c) => c.n.startsWith("UI "))

  const aliases: Issue[] = []
  for (const c of semantic) {
    if (!c.d) {
      if (!c.n.includes("Transparency")) aliases.push([c.n, `no palette alias in its description (${c.h}).`])
      continue
    }
    const target = palette[alias(c).toLowerCase()]
    if (!target) aliases.push([c.n, `description names “${alias(c)}”, which is not a palette token.`])
    else if (target !== c.h) aliases.push([c.n, `value ${c.h} differs from ${alias(c)} (${target}).`])
  }

  const access: Issue[] = []
  for (const [root, mode] of [["UI Light", "light"], ["UI Dark", "dark"]]) {
    const list = semantic.filter((c) => c.n.startsWith(root))
    const background = list.find((c) => c.n.endsWith("/BackgroundPrimary"))!.h
    for (const c of list.filter((c) => c.n.includes("/Text/") && !c.n.includes("Inverse"))) {
      const ratio = contrast(c.h, background)
      const name = c.n.split("/")[2]
      if (ratio < 4.5)
        access.push([`${name} (${mode})`, `${ratio.toFixed(1)}:1 on BackgroundPrimary, below WCAG AA for normal text${/Subdued/.test(name) ? " (may be intended for disabled text)" : ""}.`])
    }
  }
  for (const [name, a, b] of [["White on Filled button", "#FFFFFF", "#3A83F9"], ["White on Sell button", "#FFFFFF", "#F65858"]]) {
    const ratio = contrast(a, b)
    if (ratio < 4.5)
      access.push([name, `${ratio.toFixed(1)}:1. Passes AA only as large text (3:1), which needs at least 18.66px bold, so the 14–18px labels fall short.`])
  }

  return [
    { title: "Token aliases", issues: aliases },
    { title: "Contrast", issues: access },
    {
      title: "Structure",
      issues: [["Variables", "spacing and radius are not published as variables, and the files define styles only, so tokens cannot switch mode automatically."]],
    },
  ]
}
