# Batch brief

You are porting one batch of components into Gneiss, David's UI library. The batch number and its component list are in `briefs/port-batches.md`. Read `handover.md` first, all of it: it holds the decisions, the build process ("How every component is built") and the traps. Do not read anything else you don't need.

## The rules that matter most

- Untitled UI is the only visual reference: code in `C:\Users\DavidOdunjo\Codebase\untitled-ui\src\components\`, feel on untitledui.com. Never copy or look at the old Gneiss (`main` branch of `davidodunjo/gneiss`).
- Where Untitled has the component, its look and behaviour win; keep shadcn's names, parts and `data-slot` values (`gh api repos/shadcn-ui/ui/contents/apps/v4/registry/bases/base/ui/<name>.tsx -H "Accept: application/vnd.github.raw"`).
- Build each component twice, `registry/bases/ui-sdk/ui/<name>.tsx` and `registry/bases/base/ui/<name>.tsx`, sharing `registry/styles/<name>.ts`. UI SDK docs are in `node_modules/@ui-sdk/react/docs/components/<name>.md`; Base UI types are in `node_modules/@base-ui/react`.
- Copy Button and Card exactly as patterns: `registry/styles/button.ts`, `registry/bases/*/ui/button.tsx`, `registry/catalog/button.ts`, `src/hooks/useButtonDemo.ts`, `src/components/button-demo/`, `src/routes/_docs/components.button.tsx`.
- Tokens: use Gneiss's (`src/styles.css`), monochrome. Untitled's `text-secondary` is `text-secondary-foreground`, `text-tertiary` is `text-muted-foreground`, `fg-quaternary` is `text-icon`, `border-primary`/`ring-primary` is `ring-input`, `border-secondary` is `border`/`ring-border`, `bg-primary_hover` is `bg-accent`, brand is `primary`. Never `font-semibold` or `font-bold`: use `font-medium`. No `sm` size: Untitled's smallest is `default`. Icons only from `@untitledui/icons`.
- **Density is Gneiss's "Tight", not Untitled's.** David chose it at `/samples/density` (column B), from `davidodunjo/duet`. Untitled sets colours, borders, shadows, radii and type; spacing is tighter: popups `p-1` with 32px rows (`h-8 px-1.5 rounded-md`, `gap-px`), separators inset `mx-2`, popovers `p-3 gap-2`, dialogs and sheets `p-4 gap-3` with title and text left-aligned and footer buttons at natural width on the right (`gap-2`, stacked on phones), tooltips `px-2 py-1 text-xs max-w-44`. Reuse batch 1's `registry/styles/popover.ts`, `menu.ts`, `select.ts`, `dialog.ts` and `tooltip.ts`, which already follow it. Measure against Untitled for look, then keep these spacings.
- Every icon-only button in a demo gets a Tooltip with its name (and its shortcut as Kbd keys if it has one), never a `title` attribute. This is also a rule in Button's catalog entry, so the Gneiss skill teaches it.
- **Ideas from duet, all approved** (samples at `/samples/duet-ideas`, code in `src/components/samples/duet/`). Build them into the components they belong to:
    1. Pill control groups: Button Group gets a `pill` variant (one muted pill, `rounded-2xl bg-muted px-1 py-0.5`, ghost `h-7 rounded-full px-1.5 text-xs` buttons inside).
    2. Selection mark: in menus, selects and lists the selected row's check sits at the far right and replaces its shortcut. No raised or elevated selected row in any look (David dropped it).
    3. Shortcut tooltips: Kbd renders keys; a tooltip can hold a label and Kbd keys in one row.
    4. Search palette: Command is the app-wide palette (batch 2 builds it).
    5. (Dropped: the two looks and the swatch.)
    6. Two-line rows: menu items, select items and Item take an optional muted one-line hint under the label (`text-sm leading-4` over `text-xs leading-4`).
    7. Details: grey text selection is global already; one red (`destructive`) for anything destructive; quiet icon actions are ghost `icon-xs` buttons at 24px with icons at 70% foreground.
- Change only what the batch needs. Don't restyle anything outside it.
- No new dependencies without asking David. Do not commit.

## Gneiss's one look

Gneiss has a single look (David scrapped Pillow, Contour and the Customize swatch). Build it into each component's styles module, never as overrides elsewhere:

- Surfaces (card, popup, dialog, sheet, toast) and fields keep Untitled's fills, rings and shadows as measured.
- Pills and groups (chips, control groups, the menubar) are filled `bg-foreground/6` with no ring or shadow.
- A selected tab or an open bar trigger is raised: `bg-thumb shadow-xs-skeuomorphic`. Selected options in lists are not raised; only the check marks them.

## Each component, in order

1. Read its Untitled source and shadcn source.
2. Open the Untitled example on untitledui.com in the Browser pane and use it: hover, focus by keyboard, open, close, disabled.
3. Build both bases, the catalog entry (`registry/catalog/<name>.ts`), the demo hook, preview, controls and route, and add it to `src/configs/navigationConfig.ts` alphabetically.
4. Measure it with `scripts/measureAgainstUntitled.js` (batch 1 writes it, see below). Anything more than 1px or one colour step off fails; fix it.
5. Check both bases at 375px and desktop, light and dark, keyboard included. No horizontal scroll, no console errors.

## Batch 1 only: write the measuring script first

`scripts/measureAgainstUntitled.js`, run in the browser with `(await import("/scripts/measureAgainstUntitled.js?v=1")).measure(selector)` on both pages. It returns height, width, padding, gap, radius, border and ring colour and width, box-shadow, background, colour, font size, weight and line height for the element and its direct children, as JSON, so the two results can be compared side by side. Keep it small and dependency-free. Serve it from `public/scripts/` so the dev server can load it.

## Keep usage low

Read only the files you need, in the line ranges you need. Prefer `read_page` and computed-style JavaScript over screenshots. Don't re-read files you just edited. Run `bun run check` once per component, not after every edit. Dev server: check port 3000 first; start it with `bun run dev` in the background only if nothing is listening.

## When the batch is done

Run `bun run check` and confirm it passes. Update `handover.md` (where it stands, any new traps; under a page). Then end with a short report: what you built, what you measured, anything you could not match and why, anything unverified, and one or two ideas per component for replacing a clunky default with something more intuitive (David's bar for "premium"; see Select's hover-scroll arrows). Propose them; don't build them.
