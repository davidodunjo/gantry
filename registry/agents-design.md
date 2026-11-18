## Design system

This project's UI is built on Gantry, and its taste lives in `src/design`, not in chat. Before any UI change, in this order:

1. Read `src/design/rules.md` for the components you are touching and `src/design/taste.md` for the direction.
2. Build only from Gantry components in `src/components/ui`, token classes from `src/design/tokens.css`, `<Motion preset>` and `useMotionTransition` from `@/components/ui/motion`, and `playSound` from `@/components/ui/sound`. If nothing fits, add a token, preset or variant; never inline a value.
3. Run `bun run check` and fix every line it prints. Each message names the fix. Use `// design-exception: <reason>` only for a deliberate break, and expect it to be counted.
4. Look at the result in the browser, light and dark, desktop and phone, and review it against `src/design/taste.md` line by line before calling it done.

When the look of something is not decided yet, follow `.claude/skills/interviewing-taste/SKILL.md`: show variants on a SampleBoard under `/samples` and let the person pick; never ask them to describe it. After any pick or correction, follow `.claude/skills/encoding-taste/SKILL.md` in the same session.
