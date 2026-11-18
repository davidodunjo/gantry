---
name: interviewing-taste
description: Use when a product or feature needs a look it doesn't have yet, when given a visual reference, or when about to build UI that src/design does not already decide.
---

The person picks and the agent proposes, because people recognise what they like far faster than they can describe it, and a description invites the agent to fill the gaps with safe, generic defaults. Never ask them to describe a look, an animation or a feel. Show two to four working variants on a SampleBoard, differing on exactly one axis, each named with its proper design term and a one-line explanation, so every pick also teaches the vocabulary. Every baseline variant must already be premium and distinctive, built from Gantry components and the presets in `src/design`, because the person is choosing between good options, never rescuing a bad one.

**Order**

Lock decisions from the outside in, because a detail picked before its direction gets thrown away. First the direction: render the same small UI under each preset in `src/design/presets` with `DirectionBoard` (import each `tokens.css` with `?raw`) and let them pick one, then run `bun scripts/gantry-init.ts --preset <name> --force` to make it the project's values. Then the foundations, one board each: type (family, body weight, scale), colour (surface steps, accent, contrast), spacing and density, radius, depth (rings, bevels, shadows), motion (feedback speed, entrance, spring bounce, press depth) and sound (on or off, which earcons, volume). Then each core component, walking every state: idle, hover, press, focus, disabled, loading, error and empty, plus typing, send, thinking, streaming and settled for anything conversational. Nothing gets built in the product until the direction, the foundations and the core components are picked.

**Raise what they didn't mention**

For every component, list the axes the person did not bring up and put the ones that change the feel on a board: press depth, hover response, focus ring, entrance and exit, timing and easing, sound, haptic, empty and loading states, and how the component behaves when the content is long or missing. Be inventive inside the direction, and say what each variant bets on.

**References**

When given a screenshot or video, break it down before building anything, because copying the look loses the behaviour. Walk each state in order and, for each one, write down the motion, its timing and easing, font weight and size, colour, spacing, sound and the feel in one word. Show that breakdown, then turn each uncertain line into a board rather than guessing.

**After each pick**

`SampleBoard` writes every pick and its notes to `src/design/picks.md`. Run the `encoding-taste` skill on new picks in the same session, so the decision lives in tokens, presets, variants or lint rules before the next board, never only in the chat. Keep the samples pages; they are the record of what was tried and the source of future modes.
