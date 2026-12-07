# Code pass

One Opus session per area improves Gneiss's code for robustness, concision and readability. The areas don't overlap, so the sessions run at once, each in its own worktree and branch.

| Area    | Files                                                |
| ------- | ---------------------------------------------------- |
| styles  | `registry/styles/**`, `registry/catalog/**`          |
| bases   | `registry/bases/ui-sdk/**`, `registry/bases/base/**` |
| site    | `src/**` except `src/routeTree.gen.ts`               |
| scripts | `scripts/**`, `public/scripts/**`, root config files |

## Rubric

- **Robust.** No unsafe casts or `any`; handle empty, missing and edge inputs; no effects that race or leak; correct ARIA.
- **Concise.** No dead code, unused exports, props or variables; no duplication. Shared logic lives in one helper. Prefer the shortest clear form.
- **Readable.** The code has no comments (David's rule), so names carry the meaning: precise names, small functions, early returns, consistent patterns across sibling files.
- **Unchanged behaviour.** Same look, same behaviour, same public API (component names, props, `data-slot` values, catalog entries, registry item names). Gneiss's rules in `handover.md` and `briefs/batch-brief.md` still hold.
- **Stay in your area.** If a fix needs a file outside it, note it in your report; don't edit it.

## Proof before committing

- `bun run check` and `bun run build` pass.
- The dev server's component pages for your area return 200 with no console errors.
- For styles and bases: install `button`, `select` and `date-range-picker` from a locally served `public/r` into a fresh shadcn project in your scratchpad, and typecheck it.

Commit on your own branch in logical Conventional Commits, with no AI attribution lines. Don't push, don't merge. Report what changed, by kind, with any risks.
