Continue Gantry, which puts the Untitled UI look on shadcn APIs. Read `handover.md` in full before you touch anything. It is the source of truth for what I want, how to build a component, and the traps already found.

Do not commit and do not push at any point in this session, even if a skill or the handover suggests it. Stay on `feat/component-library`. A lot of work is already uncommitted there, so leave it alone unless the batch needs it.

Build the batch in `briefs/next-components.md`, one component at a time, and verify each one properly before moving on: click every control, use every interactive part, keyboard, `elementFromPoint` hit-tests, Preview and Code for every value with no code overflow, light and dark at 375px and desktop, no horizontal page scroll, the console, and `/components/<name>.md` returning 200 with a markdown type.

Component pages are the playground and the install block only. The In context sections are hidden, so do not write one for a new component and do not delete the existing ones.

Keep going without stopping unless you are blocked on a decision only I can make. Adding a new dependency is one of those.

Check port 3000 before starting a server, and stop only servers you started.

When the batch is done, update `handover.md`, write the following batch's brief over `briefs/next-components.md`, and tell me what you built, anything you deviated from, and anything you could not verify.
