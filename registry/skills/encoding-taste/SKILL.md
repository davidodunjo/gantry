---
name: encoding-taste
description: Use when src/design/picks.md has entries marked "Status: new", or when the person corrects how a UI looks, moves or sounds.
---

A taste decision that lives only in the chat is lost at the next compaction or model switch, so every pick and every correction gets pushed into the codebase in the same session, as high up this ladder as it will go. First, design it out: change a token in `src/design/tokens.css`, a preset in `motion.ts` or `sound.ts`, or a component variant, so the wrong choice stops being possible. Second, check it: add a rule to `src/design/lint-rules.ts` whose message names the fix and carries the why, so the next agent learns at the moment it errs. Third, and only for what the first two cannot express, write one line in `src/design/taste.md` under Decisions, with the date and the reason. Prose is the last resort because it is the first thing an agent skips.

**What counts**

Read the new entries in `picks.md`, then the session for corrections: explicit ones ("no, softer"), silent edits to files you wrote, repeated nudges (record where they landed, not the steps), rejections and "none of these" picks, and confirmed choices a fresh agent would plausibly not repeat. Skip one-off content and functional bugs. Every rule traces back to something the person said, edited or picked; never add your own taste, because your taste is what they were correcting.

**Generalise**

Write the rule at the level that would have prevented the mistake on a different component: a class of things (raised surfaces, conversational states, destructive actions), never one screen and never everything. Use this codebase's values and token names, and "always" or "never" rather than "prefer". Use the person's own reason for the why; if they gave none, propose one marked inferred and ask before writing it, since a wrong why gets extended to cases it does not fit. If an existing rule already said this and still failed, make that rule stricter instead of adding a second one.

**Project lint rules**

`src/design/lint-rules.ts` exports `projectRules`, an array of `{ id, text, pattern }` where `pattern` is a RegExp tested per line of app code and `text` is the message. Write `text` as the fix, then the why: "Use `ease-enter` for arrivals. This app is soft modern and arrivals glide; linear entrances feel mechanical." Run `bun run check` after adding a rule, and fix or `design-exception:` every hit it finds.

**Close the loop**

Mark each handled entry in `picks.md` as `Status: encoded (<where>)`. Then tell the person in a line or two what changed and where, so they can veto it.
