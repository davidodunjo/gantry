---
title: Bubble
description: Holds one message in a conversation. A shadcn-compatible Bubble with the Untitled UI look.
base: base
component: true
---

# Bubble

Holds one message in a conversation. Gantry's Bubble keeps shadcn's four parts and takes Untitled UI's messaging bubbles: 16px text, 8px corners with a square corner on the speaker's side, and an inset ring.

## Quick reference

```tsx
import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/bubble";

<BubbleGroup>
    <Bubble variant="secondary">
        <BubbleContent>Are we still on for Friday?</BubbleContent>
    </Bubble>
    <Bubble variant="outline" align="end">
        <BubbleContent>Yes, see you at ten.</BubbleContent>
    </Bubble>
</BubbleGroup>;
```

- Default variant: `default`, a solid `bg-primary` bubble. Untitled shows others' messages as `secondary` and yours as `outline`.
- `align="end"` moves the bubble to the end and squares its top-end corner.
- At most 80% of the row wide, except `ghost`, which takes the full width.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/bubble
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/bubble.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add @base-ui/react class-variance-authority cn
```

2. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Save the source in the [Source](#source) section as `components/ui/bubble.tsx`.

4. Update the import paths to match your project.

## Usage

### In a message

Inside `Message`, a bubble follows the message's alignment.

```tsx
<Message align="end">
    <MessageContent>
        <Bubble variant="outline">
            <BubbleContent>On my way.</BubbleContent>
        </Bubble>
    </MessageContent>
</Message>
```

### Reactions

```tsx
<Bubble variant="secondary">
    <BubbleContent>Shipped it.</BubbleContent>
    <BubbleReactions>🎉 3</BubbleReactions>
</Bubble>
```

### As a button

`render` turns the content into a button or link, which darkens on hover.

```tsx
<Bubble variant="outline">
    <BubbleContent render={<button type="button" />}>Show 4 more replies</BubbleContent>
</Bubble>
```

## API reference

### Bubble

Accepts every native `<div>` attribute.

| Prop        | Type                                                                                       | Default     | Description                                |
| ----------- | ------------------------------------------------------------------------------------------ | ----------- | ------------------------------------------ |
| `variant`   | `"default" \| "secondary" \| "muted" \| "tinted" \| "outline" \| "ghost" \| "destructive"` | `"default"` | Surface of the content.                    |
| `align`     | `"start" \| "end"`                                                                         | `"start"`   | Side the bubble sits on.                   |
| `className` | `string`                                                                                   | none        | Merged last, so its classes win conflicts. |

### BubbleContent

Accepts every native `<div>` attribute, and `render` to replace the `<div>`.

### BubbleReactions

| Prop    | Type                | Default    | Description                  |
| ------- | ------------------- | ---------- | ---------------------------- |
| `side`  | `"top" \| "bottom"` | `"bottom"` | Edge the reactions overlap.  |
| `align` | `"start" \| "end"`  | `"end"`    | Corner the reactions sit in. |

### BubbleGroup

Stacks bubbles 6px apart. Accepts every native `<div>` attribute.

### Attributes

| Attribute                      | Set on    | Effect                                        |
| ------------------------------ | --------- | --------------------------------------------- |
| `data-slot="bubble"`           | Root      | Set automatically.                            |
| `data-variant`, `data-align`   | Root      | Set automatically from `variant` and `align`. |
| `data-slot="bubble-content"`   | Content   | Set automatically.                            |
| `data-slot="bubble-reactions"` | Reactions | Set automatically.                            |

## Variants

| Variant       | Use for                 | Look                                    |
| ------------- | ----------------------- | --------------------------------------- |
| `default`     | Emphasised messages.    | `bg-primary`, `text-primary-foreground` |
| `secondary`   | Others' messages.       | `bg-secondary`, `ring-border`           |
| `muted`       | Quiet system notes.     | `bg-accent`, no ring                    |
| `tinted`      | A second speaker.       | Card mixed with 8% foreground, no ring  |
| `outline`     | Your own messages.      | `bg-card`, `ring-border`                |
| `ghost`       | Long assistant replies. | No surface, no padding, full width      |
| `destructive` | Failed sends.           | `bg-destructive/10`, `text-destructive` |

## Sizes

Bubble has one size: 16px text on a 24px line, 12px by 8px padding and 8px corners, as Untitled's messages.

## Anatomy

```text
BubbleGroup
└── Bubble
    ├── BubbleContent
    └── BubbleReactions (optional)
```

## States

| State | Look                                                         |
| ----- | ------------------------------------------------------------ |
| Hover | A button or link content darkens over 100ms.                 |
| Focus | 2px `outline-ring`, offset 2px, on a button or link content. |

## Required tokens

```css
@theme inline {
    --color-background: var(--background);
    --color-foreground: var(--foreground);
    --color-muted-foreground: var(--muted-foreground);
    --color-card: var(--card);
    --color-card-foreground: var(--card-foreground);
    --color-primary: var(--primary);
    --color-primary-foreground: var(--primary-foreground);
    --color-secondary: var(--secondary);
    --color-accent: var(--accent);
    --color-border: var(--border);
    --color-input: var(--input);
    --color-ring: var(--ring);
    --color-destructive: var(--destructive);
    --shadow-skeuomorphic: inset 0 -2px 0 rgb(0 0 0 / 0.05), 0 1px 2px rgb(0 0 0 / 0.05);
}

:root {
    --background: #f5f5f5;
    --foreground: #171717;
    --muted-foreground: #171717b0;
    --card: #fbfbfb;
    --card-foreground: var(--foreground);
    --primary: var(--foreground);
    --primary-foreground: var(--background);
    --secondary: #1717170d;
    --accent: #1717170d;
    --border: #1717171f;
    --input: color-mix(in srgb, var(--foreground) 18%, transparent);
    --ring: var(--muted-foreground);
    --destructive: oklch(0.577 0.245 27.325);
}

.dark {
    --background: #111111;
    --foreground: #ececec;
    --muted-foreground: #ecececa8;
    --card: #1a1a1a;
    --secondary: #ececec12;
    --accent: #ececec12;
    --border: #ececec24;
    --destructive: oklch(0.704 0.191 22.216);
}
```

## Differences from shadcn

| Topic     | shadcn                      | Gantry                                              |
| --------- | --------------------------- | --------------------------------------------------- |
| Shape     | 12px corners, 14px text     | 8px corners with a square speaker corner, 16px text |
| Edges     | Transparent border          | Inset `ring-border`                                 |
| `tinted`  | A hue from `--primary`      | Monochrome mix, as the theme has no hues            |
| Reactions | `bg-muted` with a card ring | `bg-card` pill with `ring-border` and `shadow-xs`   |

## Rules

- Do use `secondary` for others and `outline` for yourself, as Untitled does.
- Do put bubbles inside `Message` when you show who sent them.
- Do not put more than a few lines in one bubble. Split long replies into a group.

## Source

`components/ui/bubble.tsx`

```tsx
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps } from "react";

function BubbleGroup({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="bubble-group"
            className={cn("flex min-w-0 flex-col gap-1.5", className)}
            {...props}
        />
    );
}

const bubbleVariants = cva(
    "group/bubble relative flex w-fit max-w-[80%] min-w-0 flex-col gap-1 group-data-[align=end]/message:self-end data-[align=end]:self-end",
    {
        variants: {
            variant: {
                default:
                    "*:data-[slot=bubble-content]:bg-primary *:data-[slot=bubble-content]:text-primary-foreground *:data-[slot=bubble-content]:ring-transparent [&>[data-slot=bubble-content]:is(button,a):hover]:bg-primary/90",
                secondary:
                    "*:data-[slot=bubble-content]:bg-secondary [&>[data-slot=bubble-content]:is(button,a):hover]:bg-[color-mix(in_srgb,var(--secondary),var(--foreground)_6%)]",
                muted: "*:data-[slot=bubble-content]:bg-accent *:data-[slot=bubble-content]:ring-transparent [&>[data-slot=bubble-content]:is(button,a):hover]:bg-[color-mix(in_srgb,var(--accent),var(--foreground)_6%)]",
                tinted: "*:data-[slot=bubble-content]:bg-[color-mix(in_srgb,var(--card),var(--foreground)_8%)] *:data-[slot=bubble-content]:ring-transparent [&>[data-slot=bubble-content]:is(button,a):hover]:bg-[color-mix(in_srgb,var(--card),var(--foreground)_12%)]",
                outline:
                    "*:data-[slot=bubble-content]:bg-card [&>[data-slot=bubble-content]:is(button,a):hover]:bg-[color-mix(in_srgb,var(--card),var(--foreground)_4%)]",
                ghost: "max-w-full *:data-[slot=bubble-content]:rounded-none *:data-[slot=bubble-content]:p-0 *:data-[slot=bubble-content]:ring-transparent",
                destructive:
                    "*:data-[slot=bubble-content]:bg-destructive/10 *:data-[slot=bubble-content]:text-destructive *:data-[slot=bubble-content]:ring-destructive/20 [&>[data-slot=bubble-content]:is(button,a):hover]:bg-destructive/15",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    },
);

function Bubble({
    variant = "default",
    align = "start",
    className,
    ...props
}: ComponentProps<"div"> & VariantProps<typeof bubbleVariants> & { align?: "start" | "end" }) {
    return (
        <div
            data-slot="bubble"
            data-variant={variant}
            data-align={align}
            className={cn(bubbleVariants({ variant }), className)}
            {...props}
        />
    );
}

function BubbleContent({ className, render, ...props }: useRender.ComponentProps<"div">) {
    return useRender({
        defaultTagName: "div",
        props: mergeProps<"div">(
            {
                className: cn(
                    "w-fit max-w-full min-w-0 overflow-hidden rounded-lg rounded-ss-none px-3 py-2 text-base leading-6 wrap-break-word text-foreground ring-1 ring-border transition-colors duration-100 ease-linear ring-inset group-data-[align=end]/bubble:self-end [button]:text-start [button,a]:focus-visible:outline-2 [button,a]:focus-visible:outline-offset-2 [button,a]:focus-visible:outline-ring [[data-align=end]_&]:rounded-ss-lg [[data-align=end]_&]:rounded-se-none",
                    className,
                ),
            },
            props,
        ),
        render,
        state: { slot: "bubble-content" },
    });
}

const bubbleReactionsVariants = cva(
    "absolute z-10 flex w-fit shrink-0 items-center justify-center gap-1 rounded-full bg-card px-1.5 py-0.5 text-sm shadow-xs ring-1 ring-border ring-inset has-[button]:p-0",
    {
        variants: {
            side: {
                top: "top-0 -translate-y-3/4",
                bottom: "bottom-0 translate-y-3/4",
            },
            align: {
                start: "start-3",
                end: "end-3",
            },
        },
        defaultVariants: {
            side: "bottom",
            align: "end",
        },
    },
);

function BubbleReactions({
    side = "bottom",
    align = "end",
    className,
    ...props
}: ComponentProps<"div"> & { align?: "start" | "end"; side?: "top" | "bottom" }) {
    return (
        <div
            data-slot="bubble-reactions"
            data-align={align}
            data-side={side}
            className={cn(bubbleReactionsVariants({ side, align }), className)}
            {...props}
        />
    );
}

export { BubbleGroup, Bubble, BubbleContent, BubbleReactions };
```

## Links

- Interactive page: `/components/bubble`
- shadcn Bubble: https://ui.shadcn.com/docs/components/base/bubble
