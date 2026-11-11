Continue Gantry. Read `handover.md` first and follow its "Adding a component" steps exactly. Read `src/components/ui/alert.tsx`, `src/routes/_docs/components.alert.tsx` and `public/components/alert.md` as the model before writing anything.

Build the next five: Code Block, Direction, Item, Marker and Toast.

All five are shadcn components, at `Codebase/ui/apps/v4/registry/bases/base/ui/<name>.tsx`, and none needs a new dependency. Keep their exports, part names and `data-slot` values. Untitled has no source folder for any of them, so match the closest Gantry surface:

- Code Block: the playground's code view and `src/components/CopyButton.tsx`. Keep it in its own scrolling frame at 375px.
- Direction: a provider with nothing to see. Show its effect by flipping a small layout between left-to-right and right-to-left.
- Item: Card's surface and Untitled's list rows. Show every shadcn variant and size, renaming `sm` to Gantry's sizes.
- Marker: Badge's type and spacing.
- Toast: Untitled's floating alerts, using the same look as Gantry's Alert. Toasts appear only when a button is pressed, and must stack and fit at 375px. Base UI animates them through CSS, so say so in the handover if Motion cannot drive them.

Each page has the playground and the install block, and nothing else. Do not write an In context section or an examples file.

The batches after this one need David's say-so before adding a dependency: Command needs `cmdk`, Input OTP needs `input-otp`, Resizable needs `react-resizable-panels`, Chart needs `recharts`, and Sonner needs `sonner`. Check first whether Base UI already covers the job, as it did for Drawer.

Verify every interactive part the way the handover says, and hit-test every clickable part with `document.elementFromPoint`. Add `toast` to the selectors in `scripts/browserAudit.js` if its popup should be measured.

Never use `font-semibold`. Animate value changes with Motion where it fits. Where shadcn and Untitled differ subtly, pick the more premium result. If any Untitled source conflicts with the handover's conventions, the handover wins.

Don't commit. Update `handover.md` when the batch is done, and write the following batch's brief over this file.
