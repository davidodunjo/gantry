---
title: Direction Board
description: Renders the same UI under every design preset so a product's overall direction is picked by looking, before any detail.
base: base
component: true
---

# Direction Board

The first board of a taste interview. It scopes each preset's `tokens.css` to its own stage, renders the same sample UI in each, and records the pick through `SampleBoard`.

## Quick reference

```tsx
import { DirectionBoard } from "@/components/ui/direction-board";
import editorial from "../design/presets/editorial/tokens.css?raw";
import softModern from "../design/presets/soft-modern/tokens.css?raw";

<DirectionBoard
    directions={[
        {
            id: "soft-modern",
            label: "A",
            term: "Soft modern",
            explain: "monochrome, raised cards",
            tokens: softModern,
        },
        {
            id: "editorial",
            label: "B",
            term: "Editorial",
            explain: "warm paper, serif headings",
            tokens: editorial,
        },
    ]}
    sample={<YourScreen />}
/>;
```

- Colour, type, radius and spacing change per stage. Motion and sound presets are JavaScript and stay the project's own until the pick is applied.
- After a pick, run `bun scripts/gantry-init.ts --preset <id> --force` to make it the project's values. Decisions in `taste.md` are kept.

## Installation

```bash
bunx shadcn@latest add @gantry/direction-board
```

## Source

`components/ui/direction-board.tsx`

```tsx
import { useId, type ReactNode } from "react";
import { SampleBoard, type SampleAxis } from "@/components/ui/sample-board";

type Direction = {
    id: string;
    label: string;
    term: string;
    explain: string;
    tokens: string;
};

function scopeTokens(css: string, scope: string) {
    return css
        .replace(/@media[^{]*\{\s*:root\s*\{[^}]*\}\s*\}/g, "")
        .replace(/:root\s*\{/g, `${scope} {`)
        .replace(/\.dark\s*\{/g, `.dark ${scope} {`);
}

function PresetScope({
    id,
    tokens,
    children,
}: {
    id: string;
    tokens: string;
    children: ReactNode;
}) {
    const scopeId = useId().replace(/:/g, "");
    const scope = `[data-preset-scope="${scopeId}"]`;

    return (
        <div
            data-preset={id}
            data-preset-scope={scopeId}
            className="flex w-full justify-center rounded-lg bg-background p-6 font-sans text-foreground"
        >
            <style>{scopeTokens(tokens, scope)}</style>
            {children}
        </div>
    );
}

const directionAxis: SampleAxis = {
    term: "Direction",
    explain:
        "the overall personality: colour, type, radius, motion and sound chosen together before any detail",
};

function DirectionBoard({
    id = "direction",
    directions,
    sample,
}: {
    id?: string;
    directions: Direction[];
    sample: ReactNode;
}) {
    return (
        <SampleBoard
            id={id}
            title="Direction"
            question="Which of these should the whole product feel like?"
            axis={directionAxis}
            stageClassName="p-0"
            variants={directions.map((direction) => ({
                id: direction.id,
                label: direction.label,
                term: direction.term,
                explain: direction.explain,
                render: (
                    <PresetScope id={direction.id} tokens={direction.tokens}>
                        {sample}
                    </PresetScope>
                ),
            }))}
        />
    );
}

export { DirectionBoard, PresetScope, type Direction };
```

## Links

- Presets: `src/design/presets`
