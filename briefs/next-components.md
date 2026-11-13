Continue Gantry. Read `handover.md` first.

Every shadcn component is built except Sonner, which David skipped because Toast does its job. What is left:

1. **Merge.** Batches 11 and 12 sit on `claude/final-components`. Ask David before merging into `main`, because every push to `main` deploys to production.

2. **Installation page.** David said it does not feel right yet. Three directions were mocked and shown to him:
    - **Steps:** three numbered steps, set up shadcn, add a component with the install block, then the import line.
    - **Specimen:** the current page plus a card of real Gantry components below the install block (a person row with Avatar and Badge, a Switch row, a four-digit Input OTP, Cancel and Save buttons), then "64 components. Start with Button."
    - **Centred:** the heading, one sentence with the component count and the install block centred in the column, with outline Badges linking to popular components below.
      Ask which one he wants, or which parts to combine, before building. Whatever is built, give the install block a fixed width so it stops resizing as the component name cycles. Keep his uncommitted edits to `src/routes/_docs/installation/route.tsx` (`mt-6` on the install block).

3. **Checks this session did not run.**
    - The full-site regression audit. Only the seven new pages were audited. Run `scripts/browserAudit.js` over every page at 375px and 1280px, twelve pages at a time.
    - Motion by eye in a focused window: Carousel's indicator pill, the Message Scroller jump button rising in, the Resizable grip growing, and Chart's entrance. The Browser pane was hidden, so these were checked from the DOM, not seen moving.
    - Input OTP at `xl` and larger on a phone. Six slots shrink to fit, but become slightly taller than wide. Decide whether the type should shrink with them.

Don't commit unless David asks. Update `handover.md` when done.
