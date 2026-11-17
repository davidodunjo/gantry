# Brief: llms.txt for Gantry

## Objective

Give agents one entry point to Gantry. Generate `/llms.txt` (an index) and `/llms-full.txt` (every spec joined) from the component specs at build time, so they cannot drift.

## Context

Read `handover.md` first, especially "Registry" and "What David wants". Gantry is shadcn's API with the Untitled UI look, built on Base UI, Tailwind 4 and Motion. Each component has a spec at `public/components/<name>.md`, served at `/components/<name>.md`. Each spec starts with frontmatter that has `title` and `description`. The registry is served at `https://gantry.ronaodunjo.workers.dev/r/{name}.json`.

## Deliverable

1. `scripts/buildLlmsTxt.ts`, run with Bun. It writes `public/llms.txt` and `public/llms-full.txt`.
2. `public/llms.txt` follows the llmstxt.org format: an `# Gantry` heading, a one-line `>` summary, then these sections, in this order:
    - **Install.** The `components.json` entry `"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }`, the command `bunx shadcn@latest add @gantry/<name>`, the zero-setup form `bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/<name>.json`, and the Obel Mono line, which must be the first line of the CSS file: `@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");`. Say that every component installs the `theme` item.
    - **Rules.** Copy this list exactly:
        - Icons come only from `@untitledui/icons`. Never use `lucide-react`.
        - Never use `font-semibold`. Use `font-medium`.
        - Sizes are `default`, `md`, `lg`, `xl`, `2xl` and `3xl`. `sm` does not exist.
        - Base UI, not Radix: use `render` instead of `asChild`, and `data-checked`, `data-disabled` and `data-open` instead of `data-[state=...]`.
        - Use theme tokens such as `bg-card`, `text-muted-foreground` and `ring-input`. Never hard-code colours. The theme is monochrome, so there are no success or warning colours.
        - Read a component's spec before using it.
    - **Components.** One line per spec, alphabetical by title: `- [Title](https://gantry.ronaodunjo.workers.dev/components/<name>.md): description`.
    - **Optional.** A link to `/llms-full.txt`.
3. `public/llms-full.txt` holds the same header and Install and Rules sections, then every spec in full, alphabetical by title, separated by `---`. Strip each spec's frontmatter.
4. In `package.json`, add `"llms:build": "bun run scripts/buildLlmsTxt.ts"` and make `build` run it after `registry:build`. Add `public/llms.txt` and `public/llms-full.txt` to `.gitignore` under the existing "Built by" comment.

## Constraints

- Use `bun`, never `npm` or `npx`. 4-space indent. Match the style of `scripts/buildRegistry.ts` and `scripts/syncComponentDocs.ts`.
- Touch only the files named above. Do not edit specs, components, `handover.md` or `src/`. Other uncommitted changes in the tree belong to David, so leave them alone.
- Do not commit, push or run `bun run build`.

## Checks

- `bun run llms:build` succeeds, and running it again produces identical files.
- `public/llms.txt` lists exactly as many components as there are `public/components/*.md` files.
- `bunx tsc --noEmit` passes.
- With the dev server on port 3000, `curl -s http://localhost:3000/llms.txt` returns the file, not HTML.

## Stop

Stop when the checks pass. Report the file list, the component count and the first 40 lines of `public/llms.txt`.
