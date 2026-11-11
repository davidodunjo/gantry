Continue Gantry. Read `handover.md` first and follow its "Adding a component" steps exactly. Read `src/components/ui/dialog.tsx`, `src/routes/_docs/components.dialog.tsx` and `public/components/dialog.md` as the model before writing anything.

Build the next five: Accordion, Alert, Breadcrumb, Collapsible and Hover Card.

All five are shadcn components, at `Codebase/ui/apps/v4/registry/bases/base/ui/<name>.tsx`. None has an Untitled source folder, so open untitledui.com and match the closest example there:

- Accordion: Untitled's FAQ sections. Animate the panel height with Motion, not a CSS keyframe.
- Alert: Untitled's alert and notification banners. Keep it monochrome. `destructive` is the only coloured variant.
- Breadcrumb: Untitled's breadcrumbs in page headers. Use `@untitledui/icons` chevrons and slashes.
- Collapsible: the same open and close motion as Accordion, without the styling.
- Hover Card: Popover's surface and timing. It opens on hover, so never add an open control.

Hover Card opens a popup. Read the popup traps in the handover first. Verify every interactive part the way the handover now says: change every value and hit-test every clickable part with `document.elementFromPoint`, not only the playground controls.

Never use `font-semibold`. Animate value changes with Motion where it fits. Where shadcn and Untitled differ subtly, pick the more premium result. If any Untitled source conflicts with the handover's conventions, the handover wins.

Don't commit. Update `handover.md` when the batch is done, and write the following batch's brief over this file.
