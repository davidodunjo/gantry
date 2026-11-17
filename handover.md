# Handover

Gantry puts the Untitled UI look on shadcn components: shadcn's API and part names, Untitled's styling, in a monochrome theme. Shadcn is the foundation for your design system, and Gantry is that design system. It is a Vite and TanStack Router SPA built on Base UI, Tailwind 4 and Motion.

## Where it stands

Sixty-four components exist in `src/components/ui`, which covers every shadcn component except Sonner: Accordion, Alert, Alert Dialog, Aspect Ratio, Attachment, Avatar, Badge, Badge Group, Breadcrumb, Bubble, Button, Button Group, Calendar, Card, Carousel, Chart, Checkbox, Code Block, Collapsible, Combobox, Command, Context Menu, Dialog, Direction, Drawer, Dropdown Menu, Empty, Field, Hover Card, Input, Input Group, Input OTP, Item, Kbd, Label, Marker, Menubar, Message, Message Scroller, Native Select, Navigation Menu, Pagination, Popover, Progress, Questionnaire, Radio Group, Resizable, Scroll Area, Select, Separator, Sheet, Sidebar, Skeleton, Slider, Spinner, Switch, Table, Tabs, Textarea, Toast, Toggle, Toggle Group, Tooltip and Trace. David skipped Sonner because Toast does its job. Each has an interactive playground for people at `src/routes/_docs/components.<name>.tsx` and a full spec for LLMs at `public/components/<name>.md`, served at `/components/<name>.md`. `/` redirects to `/installation`, a deliberately minimal page. `/design-tokens` is a sample Foundations page: color, surface, typography, radius, shadow, spacing and motion. It reads color values live from the root's CSS variables, so it cannot drift from `globals.css`. Its pieces live in `src/components/design-tokens/`. `/principles` lists seven principles drafted from "What David wants" below; it is a draft for David to edit, and its text lives in the `principles` array in `src/routes/_docs/principles.tsx`. Both Foundations pages share the header shell in `src/components/FoundationPage.tsx`. Card now uses the raised surface, `ring-input` with `shadow-skeuomorphic`, like the playground and install block.

Batches 11 (Carousel, Chart, Command, Input OTP, Resizable) and 12 (Message Scroller, Questionnaire) are verified and merged into `main` from `claude/final-components`, which deploys them. A full audit of all 65 pages passed at 375px and 1280px in light and dark before the merge. Command runs on Base UI Autocomplete and Input OTP on Base UI OTP Field, so neither `cmdk` nor `input-otp` is installed. The new packages are `embla-carousel-react`, `recharts`, `react-resizable-panels` 4 and `@shadcn/react`. `DESIGN.md` is deleted in David's local working tree, and his uncommitted edits to `globals.css`, the installation page and a few routes predate this work, so they are deliberately not committed. `components.json` still says `"iconLibrary": "lucide"`.

The install block in `src/components/command-block/` is a keycap: one raised pill with a single `ring-input` edge, a soft bottom bevel and a 1px drop shadow, where clicking the runner (`bunx` or `npx`) switches the package manager and a solid round key copies the exact command. The playground card uses the same edge so the two match.

`<Toaster />` is mounted once in `__root.tsx`, beside the `Outlet`, so `toast.add` works from any page.

## Registry

`bun run registry:build` runs `scripts/buildRegistry.ts`, which writes `registry.json` from every file in `src/components/ui` (dependencies and `registryDependencies` come from each file's imports), then `shadcn build` writes `public/r/<name>.json`. Both outputs are gitignored, and `bun run build` runs it first, so a deploy serves them. Every item depends on `theme`, which carries the tokens, Inter Tight, shadow and animations from `globals.css`; keep the two in step by hand. Dependencies are full URLs, so `bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/<name>.json` works with no setup, and `@gantry/<name>` works once `components.json` has `"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }`. Set `SITE_URL=http://localhost:3000` to test against the dev server. Installing Sidebar, Calendar, Command and Chart into a fresh `shadcn create -t vite -b base` app typechecked and built. Not yet tested against production, because the registry is not deployed.

`bun run llms:build` runs `scripts/buildLlmsTxt.ts`, which writes `public/llms.txt` (install steps, rules and one line per spec) and `public/llms-full.txt` (every spec joined) from `public/components/*.md`. Both are gitignored and built by `bun run build`. Gantry's rules live once, as `gantryRules` in `registry/gantry-lint.ts`. That file is also the lint: `bun registry/gantry-lint.ts <paths>` flags `lucide-react`, `font-semibold` or `font-bold`, `size="sm"`, `asChild` or `data-[state=`, and palette or arbitrary colours, and skips `components/ui`, whose overlay scrims and bevels break the colour rule on purpose. `llms.txt` and a generated Claude Code skill (`registry/gantry-skill.md`, gitignored) read the same list. The `rules` registry item installs the lint at `scripts/gantry-lint.ts` and the skill at `.claude/skills/gantry/SKILL.md`, and `theme` depends on it, so every component install brings both. `bun run docs:check` (first in `bun run build`) fails the build when a spec embeds stale component source.

Obel Mono is the only mono font; JetBrains Mono is gone. It lives in `public/fonts/obel-mono/` (OFL) and `public/_headers` opens `/fonts/*` to other origins. shadcn cannot write an `@font-face` rule (it reads each property inside an at-rule as a selector), and a remote `@import` is dropped unless it is the CSS file's first line, so each spec tells people to put `@import url(".../fonts/obel-mono/obel-mono.css");` first.

## Deploys

The site is the `gantry` Worker on Cloudflare at https://gantry.ronaodunjo.workers.dev. Workers Builds is connected to `davidodunjo/gantry`. Every push to `main` runs `bun run build` and then `bunx wrangler deploy`. A push to any other branch runs `bunx wrangler versions upload`, which makes a preview URL without touching production. `wrangler.jsonc` serves `dist` as static assets with `not_found_handling: "single-page-application"`. Real files such as `/components/<name>.md` are served as `text/markdown`, and every other path gets `index.html`. Build settings live in the dashboard under the Worker's Settings, then Builds. `wrangler dev` crashes on Windows with `ERR_IPC_CHANNEL_CLOSED`, so test on a preview URL instead.

## Next

Every push to `main` deploys to production on Cloudflare, so ask David before merging. The tokens page and card fix are committed on `main` but not pushed, and the Principles page is not yet committed; David asked to hold the push. After that, the installation page: David said it does not feel right yet, and three mock directions were shown to him (numbered steps, a live specimen card of real components, and a centred hero with popular component chips). Build the one he picks. `briefs/next-components.md` holds that brief. Apply David's `writing-code` and `writing-tsx` skills from `davidodunjo/skills`; Gantry's own conventions in this file win where they clash. Untitled's live pages map to shadcn names like this: Code Block is code-snippets, Toast is notifications, Marker is the day divider in messaging, Bubble and Message are messaging, and Input OTP is the verification code input.

`scripts/browserAudit.js` is the regression check. Run `(await import("/scripts/browserAudit.js?v=1")).auditPages({ start: 0, count: 12, popups: true })` in the browser at 375px and 1280px, twelve pages at a time because in-page scripts stop at 45 seconds. It now counts an open toast as an open popup, and reads the playground's code view as `main pre:not([data-slot])` so a Code Block's own `<pre>` is not mistaken for it.

## What David wants

- Component pages are a showcase for people, and agents read the `.md` spec for the technical side. Each page is the playground (one surface with a Preview and Code switch, then labelled segmented controls), then the install block. David has hidden the In context sections for now, and new components do not get one. The existing ones stay in the code, and `areExamplesVisible` in `ComponentPage.tsx` brings them back. Terminal cards offer bun and npm only. Controls use the sans font, and mono is only for code and commands. No API tables or anatomy panes, which belong in the markdown.
- Icons come only from `@untitledui/icons`. Package manager is `bun`, never `npm` or `npx`.
- The sidebar is Installation, Principles, Design tokens, then a collapsible Components section in alphabetical order. The section header shows a small chevron only on hover (always inside the mobile Sheet), right when closed and down when open, and its items stay flush left with no indent. No overview page.
- Premium means polish and restraint, with Motion doing the work. Every example must earn its place, and captions stay short.
- The whole site must work on phones, with no horizontal page scroll at 375px.
- Untitled UI wins on looks. Before building, open the component's page on untitledui.com and match its hero example, not only the source file. Use the full Untitled size range, and show the component in context as Untitled does, such as Avatar beside a name and email.
- Never use `font-semibold`. Where Untitled uses semibold, Gantry uses `font-medium`, and anything Untitled sets at medium under a semibold line drops to `font-normal`. Never copy a weight from Untitled.
- Popups stay closed until the user hovers or clicks. Never add an open control to a playground. `TooltipProvider` wraps the whole app in `__root.tsx`, so playground code leaves it out.
- When a subtle gap comes up between shadcn and Untitled, pick the more premium result. A changing value animates to its new state instead of snapping, as Progress does.
- Commit only when asked. David runs the dev server on port 3000, so check that port before starting another.

## Adding a component

1. **API from shadcn.** Read `Codebase/ui/apps/v4/registry/bases/base/ui/<name>.tsx`. In a cloud session, where `Codebase/` does not exist, sparse-clone `https://github.com/shadcn-ui/ui` with `apps/v4/registry/bases/base/ui` and `apps/v4/registry/styles`, and clone `https://github.com/untitleduico/react` for Untitled, outside the repo. Keep its exports, part names and `data-slot` values. Its `cn-*` classes are defined in `apps/v4/registry/styles/style-nova.css`.
2. **Look from Untitled.** Read `Codebase/untitled-ui/src/components/base/<name>/`. Copy measurements, radii, rings, shadows, text weights and timing, not its props or React Aria primitives.
3. **Translate the tokens.** Untitled and Gantry share class names with different meanings:

| Untitled                               | Gantry                               |
| -------------------------------------- | ------------------------------------ |
| `bg-primary` (page surface)            | `bg-card`                            |
| `bg-brand-solid`, any `brand` fill     | `bg-primary`                         |
| `bg-secondary`, hover surfaces         | `bg-accent` or `bg-secondary`        |
| `ring-primary`                         | `ring-input`                         |
| `ring-secondary`, `border-secondary`   | `ring-border`                        |
| `text-secondary`                       | `text-foreground/80`                 |
| `text-tertiary`, `text-placeholder`    | `text-muted-foreground`              |
| `fg-quaternary` icons                  | `text-foreground/40`, `/55` on hover |
| `error` colors                         | `destructive`                        |
| `utility-*` hues, `warning`, `success` | Dropped. The theme is monochrome.    |

4. **Write `src/components/ui/<name>.tsx`.** Use named function components, 4 spaces, and `export { X, xVariants }` on the last line. `cva` when there are variants, Badge as the model. Conventions:
    - Sizes come from Untitled, renamed so Untitled's smallest size is `default`, then `md`, `lg`, `xl`, `2xl` and `3xl`. Keep Untitled's full range, as Avatar does. `sm` never exists.
    - Base UI, not Radix: `render` instead of `asChild`, and `data-checked`, `data-unchecked`, `data-disabled` instead of `data-[state=...]`.
    - Focus is `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`. Fields use `focus-visible:ring-2 focus-visible:ring-ring` instead.
    - Edges are `ring-1 ring-inset`, not borders. Transitions are `duration-100 ease-linear`.
    - Errors are `aria-invalid:ring-destructive/40`. Field disabled is `bg-secondary` with muted text. Control disabled is 50% opacity.
    - Base UI controls that render a `<span>` need `cursor-pointer`. Small controls get the `after:absolute after:-inset-x-3 after:-inset-y-2` hit area.
    - Icons beside text use `data-icon="inline-start|end"` to tighten the padding.
    - List items (menus, Select, Combobox, the docs search) take their shape from `listItemClassName` in `src/components/ui/list-item.ts`, never their own padding. An item is 8px shorter than its trigger: 28px by default, as compact as shadcn. A sized list puts `size` on its root and sets `data-list-size` on the popup, which the items read.
5. **Add the route** as a flat dotted file, `src/routes/_docs/components.<name>.tsx`, copying `components.badge.tsx`. Options are `as const` arrays with one `useState` each. The generated code string omits default props and must match what renders. Write it on one line, because `ComponentPlayground` indents it and wraps anything past 60 characters, Prettier style. `ComponentPlayground` remounts its children when `code` changes, so `defaultChecked` and similar props take effect. Pass `stageKey` when a control must not remount, as Progress does to animate between values. The stage is at least 256px tall, or 416px with `tall`, as Table, Empty and Calendar use. Keep content clear of the Preview and Code switch in the top-right corner. Give a control in the stage an `aria-label`. `ComponentPage` renders the playground and the install block. Do not write an examples file for a new component.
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
- A page in a hidden or unfocused Browser pane can get zero animation frames, and Motion waits for them. A height or `AnimatePresence` swap can take many seconds to land, so poll for the end state before calling it broken, and judge Motion by eye in a focused window. `scripts/browserAudit.js` avoids timers for this reason.
- For a Motion height panel, use `keepMounted`, drop `hidden` from the render props, and set `inert={!state.open}`, as Accordion and Collapsible do.
- Oden's dev server also uses port 3000. If it is running, Vite moves Gantry to 3001.
- The sidebar is hidden below `lg`, where `DocsMobileMenu` opens the same links in Gantry's Sheet.
- Page and sidebar scrollbars are native and unstyled, as on anthropic.com, with `scrollbar-gutter: stable`. Only `ScrollArea` draws its own rail, copied from Anthropic's: 6px, inset 7px, shown on hover or scroll.
- A `data-horizontal:` class beats a plain one, so a user's `w-80` loses to `data-horizontal:w-full`. Put base widths in plain classes, as Slider's root does.
- Base UI writes positions as inline styles. To animate them, use `render` with a `motion` element and move the values from `style` into `animate`, as Slider and Tabs do. Skip the spring while `state.dragging` is true.
- A Base UI Select trigger gets `aria-required`, not `data-required`. Label keys its `*` off that.
- A submenu anchors to its trigger item, which sits 6px inside the popup, so `sideOffset={0}` already overlaps the popup by 6px.
- Base UI drops `className` from a `render` element. Put it on the Base UI part instead, as Dialog's close button does with `<DialogPrimitive.Close className=... render={<Button />}>`.
- The stage shrinks with the column. Wide demos use `w-full`, and fixed widths use `w-80 max-w-full`, so nothing overflows at 375px.
- A Motion shade that slides between siblings needs a `LayoutGroup` with a `useId` id per instance, as Toggle Group and Pagination do, or two instances on one page share it.
- Popups in a hidden Browser pane paint late. Read state from the DOM before trusting a screenshot, and wait a second after opening a menu before sending keys.
- CSS is kept in three places, on purpose. Hover, focus and ring changes stay `duration-100 ease-linear`, because they are state feedback rather than a changing value. Popups such as Hover Card use `data-open` CSS animations because Base UI waits for CSS to finish before unmounting, and it cannot see Motion's. Sheet, Drawer, Navigation Menu and Toast are the third: Base UI drives their swipe, size and position through CSS variables, so they use CSS transitions.
- The first visit to each page with a new Base UI import reloads the tab while Vite re-optimizes. A script cut off by a reload is not a failure, so run it again until it finishes.
- Base UI Checkbox, Switch and Radio put `id` on their hidden input, and the visible part is the `role` element. Read `aria-checked` there, while `FieldLabel htmlFor` still works.
- A native `<select>` menu is drawn by the browser, so automation cannot open it. Set the value and dispatch `change` to test one.
- `FieldSeparator` draws two lines around its label instead of masking one line with a fill, so it works on any surface.
- Sheet slides with CSS transitions on Base UI's `data-starting-style` and `data-ending-style`, not Motion, because Base UI waits for the transition before unmounting.
- Calendar uses `react-day-picker` 10. DayPicker adds and removes its animation classes with `classList`, so each must be one token. The `@theme` block in `globals.css` defines `animate-calendar-*` and `animate-shimmer` for that reason.
- Tailwind generated no CSS for `data-selected-single:` variants, so Calendar's day button uses `data-selected` instead.
- Calendar's nav row is absolute and full width over the caption, so it carries `pointer-events-none` and its buttons `pointer-events-auto`. Without that the dropdown selects never get a click.
- `toggleVariants` lives in `toggle.tsx`. Toggle Group imports it, so a change there restyles both.
- Alert Dialog's media rings are a 240px `before:` circle, so its card is `overflow-hidden`. With `overflow-y-auto` the rings add a scrollbar.
- In the Browser pane, exit animations and colour transitions can take over a second to settle. Wait about 1.5s before reading a closed popup or a computed colour.
- `ComponentPlayground` passes text before the first tag through unchanged, newlines included. Toast uses this to show its `showToast` handler above the `<Button>`. Keep that text free of `<`, keep its lines under 60 characters, and pass `tall` when the code runs past the stage.
- Hover, focus and ring changes take 100ms. Wait at least that long before reading a computed `box-shadow` or `outline`, or you will read the old value.
- Base UI shows three toasts at once. A fourth stays in the DOM with `data-limited`, invisible and unclickable, so automation that picks "the last toast" may grab it. Select `[data-slot="toast"]:not([data-limited])`.
- Base UI writes the toast stack's index, offsets and swipe distance to CSS variables, and waits for CSS transitions before removing a toast. Motion cannot drive them, so Toast uses CSS transitions, as Sheet and Drawer do.
- `DirectionProvider` only changes Base UI behaviour, such as arrow keys and popup sides. Set `dir` on an element as well to flip layout.
- TanStack Devtools' floating button sits over the bottom-right toast in dev. It is not part of the page.
- Gantry's Sheet sets its width with `data-[side=left]:` and `data-[side=right]:` classes, which beat a plain `w-*`. To resize a Sheet, use the same variants, as Sidebar's mobile sheet does.
- Sidebar is fixed to the viewport. The playground holds it in a box with a relative provider and `className="absolute h-full"` on the Sidebar.
- `react-resizable-panels` 4 writes an inline `height: 100%; width: 100%` on the Group, which beats size classes. `ResizablePanelGroup` clears both in `style`. A bare number in `defaultSize` is pixels, so use strings such as `"40%"`.
- Command filters without `cmdk`: each `CommandItem` returns nothing when it does not match, and CSS hides empty groups (`not-has-data-[slot=command-item]:hidden`) and shows `CommandEmpty` only when the list has no items. Autocomplete runs with `mode="none"`, and Command ignores `item-press` value changes so choosing an item does not fill the search.
- Input OTP slots shrink together in a narrow container. At `xl` and up on a phone they become slightly taller than wide, because the 48px type sets a minimum height.
- Recharts animates its entrance with animation frames, so in a hidden Browser pane a chart can look empty for several seconds. Poll the `.recharts-area-curve` path before calling it broken.
- `MessageScrollerProvider` defaults `autoScroll` to `false`. The jump button stays in the DOM when inactive, with `pointer-events: none` and opacity 0, and the audit skips such elements.
- Questionnaire titles are `<legend>`s, which sit outside a fieldset's flex gap, so the title carries its own bottom margin.
