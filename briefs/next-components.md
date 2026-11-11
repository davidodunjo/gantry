Continue Gantry. Read `handover.md` first and follow its "Adding a component" steps exactly. Read `src/components/ui/item.tsx`, `src/routes/_docs/components.item.tsx` and `public/components/item.md` as the model before writing anything.

Build the next five: Attachment, Bubble, Message, Sidebar and Trace.

All five are shadcn components, at `Codebase/ui/apps/v4/registry/bases/base/ui/<name>.tsx`, and none needs a new dependency. Keep their exports, part names and `data-slot` values. Read each file's imports first: Sidebar uses Button, Input, Separator, Sheet, Skeleton and Tooltip, Trace uses Collapsible, and Attachment uses Button, all of which Gantry already has. Untitled has no source folder for Attachment, Bubble, Message or Trace, so match the closest Gantry surface:

- Attachment: Item's media tile and Untitled's file upload rows in `components/application/file-upload`. Use `@untitledui/file-icons` for file types.
- Bubble: Card's surface for others' messages and `bg-primary` for your own. Keep both readable in dark mode.
- Message: Avatar beside Bubble, as Untitled shows people in context. Show a short two-sided exchange.
- Sidebar: Untitled's `components/application/app-navigation/sidebar-navigation`. Its playground must fit inside the stage, so give it a contained height with `tall`, and show collapsing to icons. Below `md` it opens in Gantry's Sheet, so check it at 375px.
- Trace: Collapsible's Motion height panel and Marker's type for each step.

Each page has the playground and the install block, and nothing else. Do not write an In context section or an examples file.

The batches after this one need David's say-so before adding a dependency: Carousel needs `embla-carousel-react`, Chart `recharts`, Command `cmdk`, Input OTP `input-otp`, Resizable `react-resizable-panels`, Sonner `sonner` and `next-themes`, and Message Scroller and Questionnaire `@shadcn/react`. Check first whether Base UI already covers the job, as its OTP Field might for Input OTP, and ask whether Sonner is still wanted now that Toast exists.

Verify every interactive part the way the handover says, and hit-test every clickable part with `document.elementFromPoint`. Add `sidebar` to the selectors in `scripts/browserAudit.js` if its mobile Sheet should be measured.

Never use `font-semibold`. Animate value changes with Motion where it fits. Where shadcn and Untitled differ subtly, pick the more premium result. If any Untitled source conflicts with the handover's conventions, the handover wins.

Don't commit. Update `handover.md` when the batch is done, and write the following batch's brief over this file.
