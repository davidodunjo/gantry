---
title: Sample Board
description: Shows two to four variants of one decision side by side, each named with its design term, and records the person's pick to src/design/picks.md.
base: base
component: true
---

# Sample Board

A dev tool for taste interviews. It shows variants that differ on exactly one axis, names each with its proper term and a one-line explanation, takes notes per variant and for the whole board, and records a pick. With the `gantryPicks()` Vite plugin, every pick is appended to `src/design/picks.md` and `picks.json`; without it, picks stay in the browser.

## Quick reference

```tsx
import { SampleBoard } from "@/components/ui/sample-board";

<SampleBoard
    id="send-button-press"
    title="Send button"
    question="How deep should the send button press?"
    axis={{ term: "Press depth", explain: "how far a control moves when pressed" }}
    variants={[
        {
            id: "shallow",
            label: "A",
            term: "Shallow",
            explain: "dips to 98%",
            render: <ShallowSend />,
        },
        {
            id: "deep",
            label: "B",
            term: "Deep",
            explain: "squashes to 94% with a spring",
            render: <DeepSend />,
        },
    ]}
/>;
```

- `id` must be stable: it keys the stored pick.
- `stageClassName` changes the stage around each variant, such as `p-0` for full-bleed samples.
- "None of these" records a rejection, which is as useful as a pick.

## Installation

```bash
bunx shadcn@latest add @gantry/sample-board
```

Then add the plugin to `vite.config.ts`:

```ts
import { gantryPicks } from "./scripts/gantry-vite";

plugins: [gantryPicks()];
```

## Rules

- Vary one axis per board. Two changes at once make the pick ambiguous.
- Every variant must already be good. The person is choosing, not rescuing.
- Use the proper term for the axis and each variant, so picking also teaches the vocabulary.

## Source

`components/ui/sample-board.tsx`

```tsx
import { Check, XClose } from "@untitledui/icons";
import { cn } from "cn";
import { useEffect, useState, type ComponentProps, type ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

type SampleAxis = {
    term: string;
    explain: string;
};

type SampleVariant = {
    id: string;
    label: string;
    term: string;
    explain: string;
    render: ReactNode;
};

type SamplePick = {
    board: string;
    title: string;
    question?: string;
    axis: SampleAxis;
    choice: { id: string; label: string; term: string } | null;
    rejected: boolean;
    notes: Record<string, string>;
    boardNote: string;
    variants: { id: string; label: string; term: string; explain: string }[];
    at: string;
};

const pickEndpoint = "/__gantry/pick";
const storagePrefix = "gantry:pick:";

function readStoredPick(board: string): SamplePick | null {
    try {
        const stored = localStorage.getItem(storagePrefix + board);
        return stored ? (JSON.parse(stored) as SamplePick) : null;
    } catch {
        return null;
    }
}

function storePick(pick: SamplePick) {
    try {
        localStorage.setItem(storagePrefix + pick.board, JSON.stringify(pick));
    } catch {
        return;
    }
}

async function sendPick(pick: SamplePick) {
    storePick(pick);
    try {
        const response = await fetch(pickEndpoint, {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(pick),
        });
        return response.ok ? "saved" : "local";
    } catch {
        return "local";
    }
}

type SampleBoardProps = Omit<ComponentProps<"section">, "title"> & {
    id: string;
    title: string;
    question?: string;
    axis: SampleAxis;
    variants: SampleVariant[];
    stageClassName?: string;
};

function SampleBoard({
    id,
    title,
    question,
    axis,
    variants,
    stageClassName,
    className,
    ...props
}: SampleBoardProps) {
    const [notes, setNotes] = useState<Record<string, string>>({});
    const [boardNote, setBoardNote] = useState("");
    const [pick, setPick] = useState<SamplePick | null>(null);
    const [status, setStatus] = useState<"idle" | "saving" | "saved" | "local">("idle");

    useEffect(() => {
        const stored = readStoredPick(id);
        if (!stored) return;
        setPick(stored);
        setNotes(stored.notes);
        setBoardNote(stored.boardNote);
    }, [id]);

    async function choose(variant: SampleVariant | null) {
        const next: SamplePick = {
            board: id,
            title,
            question,
            axis,
            choice: variant ? { id: variant.id, label: variant.label, term: variant.term } : null,
            rejected: variant === null,
            notes,
            boardNote,
            variants: variants.map(({ id: variantId, label, term, explain }) => ({
                id: variantId,
                label,
                term,
                explain,
            })),
            at: new Date().toISOString(),
        };
        setPick(next);
        setStatus("saving");
        setStatus(await sendPick(next));
    }

    return (
        <section
            data-slot="sample-board"
            aria-labelledby={`${id}-title`}
            className={cn("flex w-full min-w-0 flex-col gap-5", className)}
            {...props}
        >
            <header className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-2">
                    <h2 id={`${id}-title`} className="text-lg font-medium text-foreground">
                        {title}
                    </h2>
                    <Badge variant="outline">{axis.term}</Badge>
                    {pick && (
                        <Badge variant={pick.rejected ? "destructive" : "secondary"}>
                            {pick.rejected ? "None picked" : `Picked ${pick.choice?.label}`}
                        </Badge>
                    )}
                </div>
                {question && <p className="text-base text-foreground/80">{question}</p>}
                <p className="text-sm text-muted-foreground">
                    <span className="text-foreground/80">{axis.term}:</span> {axis.explain}
                </p>
            </header>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {variants.map((variant) => {
                    const isPicked = pick?.choice?.id === variant.id;
                    return (
                        <article
                            key={variant.id}
                            data-slot="sample-variant"
                            data-picked={isPicked || undefined}
                            className="flex min-w-0 flex-col overflow-hidden rounded-xl bg-card shadow-skeuomorphic ring-1 ring-input transition-shadow duration-feedback ease-feedback data-picked:ring-2 data-picked:ring-foreground"
                        >
                            <div
                                className={cn(
                                    "flex min-h-48 items-center justify-center bg-background p-6",
                                    stageClassName,
                                )}
                            >
                                {variant.render}
                            </div>
                            <div className="flex flex-col gap-3 border-t p-4">
                                <div className="flex flex-col gap-1">
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm font-medium text-foreground">
                                            {variant.label}
                                        </span>
                                        <span className="text-sm text-muted-foreground">
                                            {variant.term}
                                        </span>
                                    </div>
                                    <p className="text-sm text-muted-foreground">
                                        {variant.explain}
                                    </p>
                                </div>
                                <Textarea
                                    aria-label={`Notes on ${variant.label}`}
                                    placeholder="What works, what doesn't"
                                    value={notes[variant.id] ?? ""}
                                    onChange={(event) =>
                                        setNotes((current) => ({
                                            ...current,
                                            [variant.id]: event.target.value,
                                        }))
                                    }
                                />
                                <Button
                                    variant={isPicked ? "default" : "outline"}
                                    onClick={() => choose(variant)}
                                >
                                    {isPicked && <Check data-icon="inline-start" />}
                                    {isPicked ? "Picked" : `Pick ${variant.label}`}
                                </Button>
                            </div>
                        </article>
                    );
                })}
            </div>

            <div className="flex flex-col gap-3 md:flex-row md:items-start">
                <Textarea
                    aria-label="Notes on the whole board"
                    placeholder="Anything across all of them, or what you want instead"
                    value={boardNote}
                    onChange={(event) => setBoardNote(event.target.value)}
                />
                <Button variant="ghost" onClick={() => choose(null)}>
                    <XClose data-icon="inline-start" />
                    None of these
                </Button>
            </div>
            <p role="status" className="text-sm text-muted-foreground empty:hidden">
                {status === "saving" && "Saving…"}
                {status === "saved" && "Saved to src/design/picks.md."}
                {status === "local" &&
                    "Saved in this browser only. Add gantryPicks() to vite.config.ts to write picks to src/design."}
            </p>
        </section>
    );
}

export { SampleBoard, type SampleAxis, type SamplePick, type SampleVariant };
```

## Links

- Taste interview skill: `.claude/skills/interviewing-taste/SKILL.md`
