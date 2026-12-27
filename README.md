# Houdini Design System

Source-of-truth documentation for Houdini: a Next.js app built with shadcn/ui, Radix UI and Tailwind CSS v4.

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build && pnpm start
pnpm typecheck && pnpm lint
```

## Where things live

| Path | What |
| --- | --- |
| `data/*.json` | Design data: tokens, component specs, logos. **Edit here.** |
| `scripts/build-tokens.mjs` | Generates `app/tokens.css`, `public/tokens/*`, `data/token-meta.json`, `registry.json` |
| `components/houdini/` | Houdini components (also published through the registry) |
| `components/demos/` | Usage examples shown on component pages |
| `components/ui/` | shadcn/ui components used by the docs site itself |
| `lib/component-docs.ts` | Which examples appear on which component page |

`pnpm tokens` and `pnpm registry` run automatically before `dev` and `build`.

## Add a component

1. Create `components/houdini/<name>.tsx` and `components/demos/<name>.tsx`.
2. Add it to `registry/items.json` and to `examples` in `lib/component-docs.ts`.

## Data provenance

`data/` and `public/logos/` were extracted from the single-file export `houdini-design-system.html`,
compiled from three Figma files on 27 Dec 2026. There is no automatic Figma sync: where this differs
from Figma, Figma wins. It is a working reference, not an official Ajaib publication.
