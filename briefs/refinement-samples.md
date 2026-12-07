# Refinement samples brief

David wants Gantry to feel premium through intuitive interactions: replace a clunky default with something more natural. Select is the reference: its scrollbar became hover-to-scroll arrows at shadcn's pacing plus a 2px position line (`registry/styles/select-scroll-arrows.tsx`, `registry/styles/select.ts`). Build interactive samples of nine more such refinements so David can pick which to build into the components. Samples only: do not change any component in `registry/`.

Read `handover.md` first (the rules, Tight density, tokens, traps). Copy the samples pattern from `src/components/samples/duet/` (`SampleSection`, one file per sample) and the route `src/routes/samples.duet-ideas.tsx`. New route: `/samples/refinements` at `src/routes/samples.refinements.tsx`, components in `src/components/samples/refinements/`. Use the real Gantry components from `registry/bases/ui-sdk/ui/` wherever the refinement lives inside one; where a refinement needs behaviour the component lacks, build it in the sample file. Each sample states its bet in one line and is interactive.

## The nine

1. **Dropdown and Context Menu:** submenus stay open while the pointer moves diagonally toward them (a safe triangle), and single-letter shortcuts work while the menu is open (P Profile, R Rename, D Delete, shown at the right of each row).
2. **Tooltip:** once one tooltip has opened, moving to a neighbouring button opens its tooltip instantly (a toolbar of 5 icon buttons).
3. **Dialog and Alert Dialog:** on phones the dialog is a bottom sheet you swipe down to close; in Alert Dialog, Cancel takes the initial focus so Enter never confirms a destructive action by accident.
4. **Sheet and Drawer:** close with a fling (velocity, not only distance), with a little resistance when dragged past the open edge.
5. **Toast:** stacked toasts collapse into one card showing the newest with the others peeking behind; hovering fans them out; timers pause while hovered, focused or the tab is hidden.
6. **Command:** with an empty search, recent picks show first; Tab completes the top match into the field.
7. **Menubar:** once one menu is open, moving across the bar switches menus without clicking.
8. **Combobox:** the same scroll arrows and indicator as Select; when chips overflow one line, they collapse to the first few and a "+3" chip.
9. **Card:** an option to make the whole card one click target, with a single clean focus ring and inner buttons still separately clickable.

## Done

All nine on `/samples/refinements`, each working with mouse and keyboard, checked at 375px and desktop in light and dark, no console errors, `bun run check` passing. Do not edit `registry/`, `src/styles.css` or `handover.md` (another session is building the Pillow and Contour looks in parallel). No new dependencies, no commit. End with a short report: what each sample does and anything you could not get to feel right.
