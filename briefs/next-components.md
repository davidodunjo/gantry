Continue Gantry. Read `handover.md` first and follow its "Adding a component" steps exactly.

Eight shadcn components remain: Carousel, Chart, Command, Input OTP, Message Scroller, Questionnaire, Resizable and Sonner. Every one needs a new dependency, so before writing code, ask David which to build and get his approval for each package:

- Carousel: `embla-carousel-react`.
- Chart: `recharts`.
- Command: `cmdk`. Check first whether Base UI's Combobox or Autocomplete covers it.
- Input OTP: `input-otp`. Base UI's OTP Field may replace it.
- Resizable: `react-resizable-panels`.
- Sonner: `sonner` and `next-themes`. Gantry's Toast already does this job, so ask whether Sonner is still wanted.
- Message Scroller and Questionnaire: `@shadcn/react`.

Build at most five in this batch, from the ones David approves. Read `src/components/ui/item.tsx`, `src/routes/_docs/components.item.tsx` and `public/components/item.md` as the model. Each page has the playground and the install block, and nothing else.

Verify every interactive part the way the handover says, hit-test every clickable part with `document.elementFromPoint`, and run `scripts/browserAudit.js` on the new pages at 375px and 1280px in light and dark.

Never use `font-semibold`. Animate value changes with Motion where it fits. Where shadcn and Untitled differ subtly, pick the more premium result. If any Untitled source conflicts with the handover's conventions, the handover wins.

Don't commit. Update `handover.md` when the batch is done, and write the following batch's brief over this file.
