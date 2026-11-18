# Handover

Gantry is a design system on shadcn: shadcn's API and part names, Untitled UI's look, Base UI, Tailwind 4 and Motion. It ships 68 components as a shadcn registry, plus a taste system that keeps each product's design decisions in its codebase, enforced by lint, so Claude and Codex build to the same taste. The docs site is a Vite and TanStack Router SPA deployed to Cloudflare.

Read `docs/conventions.md` before changing components, `docs/design-system.md` before changing tokens, presets, lint or init, and `docs/registry.md` before changing the registry or deploys.

## Where it stands

Branch `feat/design-system` holds the design system, unpushed and unmerged. Every value in `src/components/ui` now comes from tokens in `src/design/tokens.css` or presets in `src/design/motion.ts`; `src/gantry.css` maps them to utilities. New: `Motion`, `playSound`, `SampleBoard`, `DirectionBoard`, the `gantryPicks` Vite plugin, an 11-rule lint with project rules and counted exceptions, token contrast and motion sync checks, four direction presets, the `interviewing-taste` and `encoding-taste` skills, the AGENTS.md pre-flight, and `gantry-init`. `bun run build`, `bun run check` and `bun scripts/testInit.ts` pass. `/samples` shows the direction board, an entrance board and a sound board.

Not yet tested: installing `init.json` from a served registry into a real shadcn project (only the init script is tested, against a fixture), and the Playwright screenshot script, since Playwright is not installed here.

## In flight

Duet adoption: run init in Duet on its own branch, fix what `bun run check` flags, and turn Duet's `design/taste.md` rules into tokens and lint rules.

## Next

1. Push `feat/design-system` for a preview URL, then install `init.json` from it into a fresh `shadcn create -t vite -b base` app and fix what breaks. Ask David before merging, because `main` deploys to production.
2. Clear the docs site's ~70 lint breaks (`bun registry/gantry-lint.ts`), then drop `--skip-app` from `bun run check`.
3. Add docs pages for Motion, Sound, Sample Board and Direction Board, and show the presets on the site.
4. The installation page still needs one of the three directions David was shown; `briefs/next-components.md` has the brief.

## Traps

- Restart the dev server after changing what `@theme inline` reads; Vite can keep stale Tailwind output.
- `scripts/browserAudit.js` and `src/configs/navigationConfig.ts` show as modified from line endings only. Leave them.
- Never pass `--overwrite` to `shadcn add` in a project; it resets `src/design`.
