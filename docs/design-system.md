# Design system

Gantry keeps a product's taste in its codebase instead of in chat, so it survives compaction and transfers between Claude and Codex. Each decision goes as high up this ladder as it will go: design it out (a token, preset or variant makes the wrong choice impossible), check it (a lint rule whose message names the fix and the why), and only then prose in `taste.md`.

## Ownership

Gantry owns the names; the project owns the values.

| File                       | Owner   | Holds                                                                                                                               |
| -------------------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `src/gantry.css`           | Gantry  | `@theme inline` mappings from tokens to Tailwind utilities, the `duration-*` and `scale-press` utilities, keyframes and base styles |
| `src/design/tokens.css`    | Project | Every colour, font, radius, press depth, duration and easing value, light and dark                                                  |
| `src/design/motion.ts`     | Project | `duration`, `ease`, `transitions` and `motionPresets` for Motion                                                                    |
| `src/design/sound.ts`      | Project | Named sound events and volume                                                                                                       |
| `src/design/rules.md`      | Project | Short rules per component                                                                                                           |
| `src/design/taste.md`      | Project | The direction, the feel and dated decisions with reasons                                                                            |
| `src/design/lint-rules.ts` | Project | Extra lint rules from corrections                                                                                                   |
| `src/design/picks.md`      | Project | Every SampleBoard pick, waiting to be encoded                                                                                       |

The project's main CSS imports `./design/tokens.css` and `./gantry.css` and keeps no `:root` theme of its own, so there is one source of truth. In this repo, `src/design` holds the soft modern values that ship as defaults.

## Primitives

- `<Motion preset>`, `MotionPresence`, `useMotionTransition` in `src/components/ui/motion.tsx`. Reduced motion keeps opacity only.
- `playSound(name)` in `src/components/ui/sound.ts`, synthesized with Web Audio and mutable.
- `<SampleBoard>` and `<DirectionBoard>` for taste interviews. The `gantryPicks()` Vite plugin in `registry/gantry-vite.ts` writes picks to `src/design/picks.md` and `picks.json`. This repo's `/samples` shows both.

## Checks

`bun run check` runs `registry/gantry-check.ts`: the lint over app code, the component-token lint over `src/components/ui` (with `--components`), token contrast in light and dark, CSS and Motion timing sync, and `tsc`. `--shots` adds `registry/gantry-shots.ts`, which screenshots every `/samples` page at 1280px and 375px in light and dark with Playwright. In this repo, `check` skips the docs site's app code (`--skip-app`), which still has about 70 breaks, and also runs `scripts/checkPresets.ts`, which keeps every preset on the token contract.

Lint rules live in `gantryRules` in `registry/gantry-lint.ts`: `icons`, `font-weight`, `sizes`, `base-ui`, `tokens`, `raw-motion`, `raw-timing`, `raw-elements`, `arbitrary-values`, `inline-style`, `restyle` and, for components only, `component-tokens`. `// design-exception: <reason>` on or above a line excuses it and is counted.

## Presets

`registry/presets/<name>` holds `tokens.css`, `motion.ts`, `sound.ts` and `taste.md` for `dense-pro`, `editorial` and `playful`; `soft-modern` takes its files from `src/design`. Add a preset by copying one, changing values only, then running `bun scripts/checkPresets.ts`.

## Installing into a project

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/init.json
bun scripts/gantry-init.ts --preset soft-modern
```

`gantry-init` copies the preset into `src/design` (kept unless `--force`; `--force` keeps `taste.md` decisions), strips shadcn's `:root`, `.dark`, `@theme inline` and `@layer base` blocks from the main CSS (backup in `src/design/.init-backup.css`), adds the imports, the `check`, `lint:design` and `shots` scripts, the AGENTS.md pre-flight between `gantry:design` markers, a `CLAUDE.md` pointer, the picks plugin, and `src/routes/samples/direction.tsx`. `bun scripts/testInit.ts` tests it against a fixture project.

## Skills

`registry/skills/interviewing-taste` and `registry/skills/encoding-taste` install to `.claude/skills/`. The AGENTS.md pre-flight (`registry/agents-design.md`) points to both by path, so Codex follows them too.
