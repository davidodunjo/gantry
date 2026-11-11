# Handover

Gantry puts the Untitled UI look on shadcn components: shadcn's API and part names, Untitled's styling, in a monochrome theme. Shadcn is the foundation for your design system, and Gantry is that design system. It is a Vite and TanStack Router SPA built on Base UI, Tailwind 4 and Motion.

## Where it stands

Thirty-two components exist in `src/components/ui`: Alert Dialog, Avatar, Badge, Badge Group, Button, Button Group, Calendar, Card, Checkbox, Combobox, Dialog, Dropdown Menu, Empty, Input, Label, Pagination, Popover, Progress, Radio Group, Select, Separator, Sheet, Skeleton, Slider, Spinner, Switch, Table, Tabs, Textarea, Toggle, Toggle Group and Tooltip. Each has an interactive playground for people at `src/routes/_docs/components.<name>.tsx` and a full spec for LLMs at `public/components/<name>.md`, served at `/components/<name>.md`. `/` redirects to `/installation`, a deliberately minimal page.

Everything through batch 5 is committed and pushed on `feat/component-library`. `DESIGN.md` is deleted in the working tree, and that deletion predates this work, so it is deliberately not committed. The `@gantry` registry is not published, so the install commands do not work yet. `components.json` still says `"iconLibrary": "lucide"`.

## Next

`briefs/next-session.md` is the prompt for the next session: improve the component and Installation pages, then build two batches without committing. The next batch is briefed in `briefs/next-components.md`. Components ship five at a time. About 34 shadcn components remain, so roughly seven batches, fewer if chat-only parts such as Message, Bubble and Trace are skipped.

## What David wants

- Every page is one playground: the component in a stage with a Preview and Code switch, then segmented controls. Preview is the default, because the site is for experiencing components, and agents read the `.md` spec instead. Controls use the sans font, and mono is only for code and commands. No static example grids and no anatomy or size panes, which only help agents and belong in the markdown.
- Icons come only from `@untitledui/icons`. Package manager is `bun`, never `npm` or `npx`.
- The sidebar stays flat: Installation, then an ungrouped alphabetical Components list. No overview page.
- Premium means less on the page, with Motion doing the work. Don't add sections.
- Untitled UI wins on looks. Before building, open the component's page on untitledui.com and match its hero example, not only the source file. Use the full Untitled size range, and show the component in context as Untitled does, such as Avatar beside a name and email.
- Never use `font-semibold`. Where Untitled uses semibold, Gantry uses `font-medium`, and anything Untitled sets at medium under a semibold line drops to `font-normal`. Never copy a weight from Untitled.
- Popups stay closed until the user hovers or clicks. Never add an open control to a playground. `TooltipProvider` wraps the whole app in `__root.tsx`, so playground code leaves it out.
- When a subtle gap comes up between shadcn and Untitled, pick the more premium result. A changing value animates to its new state instead of snapping, as Progress does.
- Commit only when asked. David runs the dev server on port 3000, so check that port before starting another.

## Adding a component

1. **API from shadcn.** Read `Codebase/ui/apps/v4/registry/bases/base/ui/<name>.tsx`. Keep its exports, part names and `data-slot` values. Its `cn-*` classes are defined in `apps/v4/registry/styles/style-nova.css`.
2. **Look from Untitled.** Read `Codebase/untitled-ui/src/components/base/<name>/`. Copy measurements, radii, rings, shadows, text weights and timing, not its props or React Aria primitives.
3. **Translate the tokens.** Untitled and Gantry share class names with different meanings:

| Untitled                                    | Gantry                                 |
| ------------------------------------------- | -------------------------------------- |
| `bg-primary` (page surface)                 | `bg-card`                              |
| `bg-brand-solid`, any `brand` fill          | `bg-primary`                           |
| `bg-secondary`, hover surfaces              | `bg-accent` or `bg-secondary`          |
| `ring-primary`                              | `ring-input`                           |
| `ring-secondary`, `border-secondary`        | `ring-border`                          |
| `text-secondary`                            | `text-foreground/80`                   |
| `text-tertiary`, `text-placeholder`         | `text-muted-foreground`                |
| `fg-quaternary` icons                       | `text-foreground/40`, `/55` on hover   |
| `error` colors                              | `destructive`                          |
| `utility-*` hues, `warning`, `success`      | Dropped. The theme is monochrome.      |

4. **Write `src/components/ui/<name>.tsx`.** Use named function components, 4 spaces, and `export { X, xVariants }` on the last line. `cva` when there are variants, Badge as the model. Conventions:
    - Sizes come from Untitled, renamed so Untitled's smallest size is `default`, then `md`, `lg`, `xl`, `2xl` and `3xl`. Keep Untitled's full range, as Avatar does. `sm` never exists.
    - Base UI, not Radix: `render` instead of `asChild`, and `data-checked`, `data-unchecked`, `data-disabled` instead of `data-[state=...]`.
    - Focus is `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`. Fields use `focus-visible:ring-2 focus-visible:ring-ring` instead.
    - Edges are `ring-1 ring-inset`, not borders. Transitions are `duration-100 ease-linear`.
    - Errors are `aria-invalid:ring-destructive/40`. Field disabled is `bg-secondary` with muted text. Control disabled is 50% opacity.
    - Base UI controls that render a `<span>` need `cursor-pointer`. Small controls get the `after:absolute after:-inset-x-3 after:-inset-y-2` hit area.
    - Icons beside text use `data-icon="inline-start|end"` to tighten the padding.
5. **Add the route** as a flat dotted file, `src/routes/_docs/components.<name>.tsx`, copying `components.badge.tsx`. Options are `as const` arrays with one `useState` each. The generated code string omits default props and must match what renders. Write it on one line, because `ComponentPlayground` indents it and wraps anything past 60 characters, Prettier style. `ComponentPlayground` remounts its children when `code` changes, so `defaultChecked` and similar props take effect. Pass `stageKey` when a control must not remount, as Progress does to animate between values. The stage is 240px tall, or 416px with `tall`, as Table, Empty and Calendar use. Keep content clear of the Preview and Code switch in the top-right corner. Give a control in the stage an `aria-label`.
6. **Add it** to `src/configs/navigationConfig.ts`, alphabetically.
7. **Write the spec.** Copy `public/components/badge.md` and keep its section order: frontmatter, Quick reference, Installation, Usage, API reference, Variants, Sizes, Anatomy, States, Required tokens, Differences from shadcn, Rules, Source, Links. Take props from `node_modules/@base-ui/react/<name>/**/*.d.ts` and differences from the real shadcn file, never from memory. Leave `## Source` as a path line and an empty `tsx` block.
8. **Finish, in this order.** Run `bunx oxfmt --write src public/components scripts`, then `bun run docs:sync`, then `bunx tsc --noEmit`. Run `bun run docs:sync` again after any change in `src/components/ui`, because each spec embeds its source.
9. **Verify in the browser.** Click every control at `/components/<name>`, and use every interactive part of the component itself: change each select, open each menu, press each button. Hit-test with `document.elementFromPoint` at the part's center to catch an overlay that swallows clicks. Measure computed heights, colors and ARIA state against the spec, using `.h-60` for the stage and `[aria-label="Size"] button` for controls. Repeat the key states in dark mode, read the console, and confirm `/components/<name>.md` returns 200.

## Traps

- `tsr.config.json` ignores folders named `components`, so component routes must stay flat dotted files.
- Tailwind cannot see interpolated class names such as `hover:${x}`. Write classes as literals.
- The first visit to a page with a new Base UI import makes Vite re-optimize and reload. The stage is briefly empty, so wait and retry before calling it broken.
- `@/` old-path 404s in the console from earlier moved Button files are stale HMR noise.
- Never put `outline-none` beside `focus-visible:outline-2`. Tailwind 4's `outline-none` sets `--tw-outline-style: none`, so the focus ring computes to `outline-style: none` and never draws. Fields keep `outline-none` because they focus with `ring-2`.
- Base UI positions a popup once and does not follow an anchor moved by a transform. Hover-opened popups are fine, because the page has settled by then. Don't open a popup on mount.
- `BadgeGroup` finds a trailing addon with `Children.toArray`, because CSS cannot see text nodes. A Fragment around the addon hides it, so keep it a direct child.
- A page in a hidden or unfocused Browser pane gets very few animation frames. Measure with `offsetHeight`, and judge Motion by eye in a focused window.
- Oden's dev server also uses port 3000. If it is running, Vite moves Gantry to 3001.
- The sidebar is hidden below `lg`, with no mobile menu yet.
- Setting `scrollbar-color` or `scrollbar-width` makes Chrome ignore the `::-webkit-scrollbar` rules.
- A `data-horizontal:` class beats a plain one, so a user's `w-80` loses to `data-horizontal:w-full`. Put base widths in plain classes, as Slider's root does.
- Base UI writes positions as inline styles. To animate them, use `render` with a `motion` element and move the values from `style` into `animate`, as Slider and Tabs do. Skip the spring while `state.dragging` is true.
- A Base UI Select trigger gets `aria-required`, not `data-required`. Label keys its `*` off that.
- A submenu anchors to its trigger item, which sits 6px inside the popup, so `sideOffset={0}` already overlaps the popup by 6px.
- Base UI drops `className` from a `render` element. Put it on the Base UI part instead, as Dialog's close button does with `<DialogPrimitive.Close className=... render={<Button />}>`.
- The stage is 544px wide. Wide demos such as Pagination use `w-full`, not a fixed width.
- A Motion shade that slides between siblings needs a `LayoutGroup` with a `useId` id per instance, as Toggle Group and Pagination do, or two instances on one page share it.
- Popups in a hidden Browser pane paint late. Read state from the DOM before trusting a screenshot, and wait a second after opening a menu before sending keys.
- Sheet slides with CSS transitions on Base UI's `data-starting-style` and `data-ending-style`, not Motion, because Base UI waits for the transition before unmounting.
- Calendar uses `react-day-picker` 10. DayPicker adds and removes its animation classes with `classList`, so each must be one token. The `@theme` block in `globals.css` defines `animate-calendar-*` and `animate-shimmer` for that reason.
- Tailwind generated no CSS for `data-selected-single:` variants, so Calendar's day button uses `data-selected` instead.
- Calendar's nav row is absolute and full width over the caption, so it carries `pointer-events-none` and its buttons `pointer-events-auto`. Without that the dropdown selects never get a click.
- `toggleVariants` lives in `toggle.tsx`. Toggle Group imports it, so a change there restyles both.
- Alert Dialog's media rings are a 240px `before:` circle, so its card is `overflow-hidden`. With `overflow-y-auto` the rings add a scrollbar.
- In the Browser pane, exit animations and colour transitions can take over a second to settle. Wait about 1.5s before reading a closed popup or a computed colour.
