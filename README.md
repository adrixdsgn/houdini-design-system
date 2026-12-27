# Houdini Design System

The source-of-truth documentation site for Houdini (beta): design tokens, components, logos and
exports in one place. It is built with Next.js, React, TypeScript, Tailwind CSS v4, shadcn/ui and
Radix UI.

> A working reference compiled from the Houdini Figma files. Not an official Ajaib publication.
> Keep this repository private: it contains Ajaib design tokens and logos.

## What's inside

| Section | What you find there |
| --- | --- |
| Get Started | Overview and installation |
| Foundations | Color, typography, spacing, radius and elevation |
| Components | 33 Houdini components with live examples |
| Assets | Logo library |
| Resources | Token exports and audit |

The components are also published as a [shadcn registry](https://ui.shadcn.com/docs/registry), so you
can copy them into another project.

## Installation

### Requirements

- Node.js 20.9 or newer
- pnpm (the version is pinned to 12.18.0 in `package.json`)
- Access to this private repository
- An internet connection for the first install and build (dependencies and the Lato font)

### Run the site

```bash
git clone git@github.com:adrixdsgn/houdini-design-system.git
cd houdini-design-system
pnpm install
pnpm dev
```

Open http://localhost:3000.

If `git clone` says "Repository not found", your SSH key belongs to an account without access.

### Production build

```bash
pnpm build
pnpm start
```

### Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Create the production build |
| `pnpm start` | Serve the production build |
| `pnpm typecheck` | Check TypeScript types |
| `pnpm lint` | Run ESLint |
| `pnpm tokens` | Regenerate the token files from `data/` |
| `pnpm registry` | Build the registry into `public/r/` |

`pnpm tokens` and `pnpm registry` run automatically before `dev` and `build`.

## Use the components in another project

The target project needs React and Tailwind CSS v4. Keep this site running (`pnpm dev`), then run
these in the target project:

```bash
pnpm dlx shadcn@latest init
```

```bash
pnpm dlx shadcn@latest add http://localhost:3000/r/tokens.json
```

```bash
pnpm dlx shadcn@latest add http://localhost:3000/r/button.json
```

Replace `button` with any component name from `registry/items.json`. Once the site is deployed,
replace `http://localhost:3000` with its address.

Houdini uses the Lato font (weights 400, 700 and 900). With Next.js:

```tsx
import { Lato } from "next/font/google"

const lato = Lato({ subsets: ["latin"], weight: ["400", "700", "900"] })

// <html lang="en" className={lato.className}>
```

## Project structure

| Path | What |
| --- | --- |
| `app/` | Pages: the homepage cover and the documentation |
| `data/*.json` | Design data: tokens, component specs, logos. **Edit here.** |
| `scripts/build-tokens.mjs` | Generates `app/tokens.css`, `public/tokens/*`, `data/token-meta.json`, `registry.json` |
| `components/houdini/` | Houdini components (also published through the registry) |
| `components/demos/` | Usage examples shown on component pages |
| `components/docs/`, `components/cover/` | Documentation layout and homepage cover |
| `components/ui/` | shadcn/ui components used by the docs site itself |
| `lib/component-docs.ts` | Which examples appear on which component page |

## Add a component

1. Create `components/houdini/<name>.tsx` and `components/demos/<name>.tsx`.
2. Add it to `registry/items.json` and to `examples` in `lib/component-docs.ts`.

## Data provenance

`data/` and `public/logos/` were extracted from the single-file export `houdini-design-system.html`,
compiled from three Figma files on 27 Dec 2026. There is no automatic Figma sync: where this differs
from Figma, Figma wins.

---

© 2026 Built by Adri · [adrixdesign.com](https://adrixdesign.com)
