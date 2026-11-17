# Brief: agent eval against llms.txt

## Objective

Find out what an agent gets wrong when it builds with Gantry from `llms.txt` alone. The orchestrator scores the result. Do not grade yourself.

## Setup

Work in the directory the prompt names, outside the Gantry repo. Create a fresh app there:

```bash
bunx shadcn@latest create -t vite -b base -p nova -n app --no-monorepo -y
```

## Task

Your only source of information about Gantry is `https://gantry.ronaodunjo.workers.dev/llms.txt` and the pages it links. Do not read the Gantry source repo or any local copy of it.

In `app/src/App.tsx`, build an account settings page with Gantry components:

- A profile section with an avatar, name and email fields, and a save button.
- A notifications section with three switches and a select for the email digest frequency.
- A plan section with a badge for the current plan and a progress bar for storage used.
- A danger zone with a delete-account button that opens a confirmation dialog.
- A tooltip on at least one icon button.

Install components with the commands `llms.txt` gives. Follow its setup steps and rules.

## Checks

- `bunx tsc -b` passes in `app`.
- `bun run build` passes in `app`.

## Stop

Stop when both checks pass, or after three failed attempts at the same error. Report the commands you ran, any step in `llms.txt` that was unclear or wrong, and any error you hit. Do not summarise your code; the orchestrator reads it.
