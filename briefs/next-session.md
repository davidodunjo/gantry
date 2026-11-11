Continue Gantry, which puts the Untitled UI look on shadcn APIs. Work through the three stages below in order, and take your time: quality matters more than speed. Keep going from one stage to the next unless you are blocked on a decision only I can make.

Do not commit and do not push at any point in this session, even if a skill or the handover suggests it. Stay on the current branch and leave all work uncommitted for me to review.

Read `handover.md` in full before you touch anything. It is the source of truth for what I want, how to build a component, and the traps already found.

## Stage 1: improve the component page and the Installation page

Improve the UI of the page every component shares (`src/components/ComponentPage.tsx`, `src/components/component-playground/`, `src/components/CommandBlock.tsx`, `src/components/DocsSidebar.tsx`, `src/routes/_docs/route.tsx`) and of `src/routes/_docs/installation/route.tsx`.

Open the pages in the browser first, in light and dark and at desktop and phone widths. Decide what actually looks weak: hierarchy, spacing, type, alignment, the stage, the controls, the code view, the install command, and motion. Then fix those things.

The handover's "What David wants" section limits this work:

- Each component page stays one playground, with Preview as the default view.
- Premium means less on the page, with Motion doing the work. Do not add sections, example grids, or an overview page.
- The sidebar stays flat: Installation, then an alphabetical list of components.
- The sidebar is hidden below `lg` and there is no mobile menu yet, so the site needs a good answer at phone width.
- The `@gantry` registry is not published, so the install commands do not work today. The Installation page must not pretend they do.

Change the shared components, not 32 separate routes. Afterwards, open a sample of existing pages, including tall stages (Table, Calendar) and popups (Select, Dialog), to confirm nothing regressed. Add anything I would need to know to `handover.md`.

## Stage 2: build the next batch

`briefs/next-components.md` holds the batch: Accordion, Alert, Breadcrumb, Collapsible and Hover Card. Build it by following the handover's "Adding a component" steps exactly. In short:

1. Take the API from shadcn: `Codebase/ui/apps/v4/registry/bases/base/ui/<name>.tsx`. Keep its exports, part names and `data-slot` values. Its `cn-*` classes are in `apps/v4/registry/styles/style-nova.css`.
2. Take the look from Untitled: read `Codebase/untitled-ui/src/components/` and open the component on untitledui.com. Match its hero example. Translate the tokens with the handover's table.
3. Write `src/components/ui/<name>.tsx` on Base UI. Use `render`, not `asChild`. Sizes start at `default`, then `md`, `lg`; `sm` never exists.
4. Add the route as a flat dotted file, `src/routes/_docs/components.<name>.tsx`, with the generated code string matching what renders. Add the component alphabetically to `src/configs/navigationConfig.ts`, and run `bun run generate-routes`.
5. Write `public/components/<name>.md` in the section order the handover gives, taking props from the Base UI types and differences from the real shadcn file, never from memory. Leave the Source block empty.
6. Run `bunx oxfmt --write src public/components scripts`, then `bun run docs:sync`, then `bunx tsc --noEmit`.

Rules that must hold:

- Never use `font-semibold`, and never copy a weight from Untitled.
- Use only `@untitledui/icons`, and `bun`, never `npm` or `npx`.
- Popups stay closed until hover or click, and a playground never gets an open control.
- Changing values animate with Motion. If you use CSS instead, say why in the handover and in your final message.

Verify each component properly before moving on. The last batch shipped a Calendar dropdown that could not be clicked, because only its rendering was checked. So for every component:

- Click every playground control, and use every interactive part of the component itself: change each value, open each popup, press each button, and try the keyboard.
- Hit-test each clickable part with `document.elementFromPoint` at its center.
- Check Preview and Code for every control value and confirm the code view does not overflow.
- Check light and dark, read the console, and confirm `/components/<name>.md` returns 200 with a markdown content type.
- Look at the result as a designer would, next to the Untitled example, and fix whatever falls short of premium.

Check whether a dev server is already running on port 3000 before starting one, and stop any you started when you finish.

When the batch is done, update `handover.md` to match the current state and write the following batch's brief over `briefs/next-components.md`.

## Stage 3: build one more batch

Build the batch you just briefed, with the same care and the same verification. Update `handover.md` and write the next brief over `briefs/next-components.md` again.

Finish by telling me what changed on the two pages, what each batch contains, anything you deviated from, and anything you could not verify.
