---
title: Card
description: Groups related content and actions on a surface. A shadcn-compatible Card with the Untitled UI look.
base: base
component: true
---

# Card

Groups related content and actions on a surface. Gantry's Card keeps shadcn's seven exports and shares the surface of Gantry's docs cards and install block: `bg-card`, a `ring-input` edge and the skeuomorphic shadow, a soft bottom bevel with a 1px drop, with Untitled's roomier padding and a footer separated by a hairline.

## Quick reference

```tsx
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

<Card className="w-sm">
    <CardHeader>
        <CardTitle>Invite people</CardTitle>
        <CardDescription>They get an email with a link to join.</CardDescription>
    </CardHeader>
    <CardContent>...</CardContent>
    <CardFooter>
        <Button variant="outline">Cancel</Button>
        <Button>Send invite</Button>
    </CardFooter>
</Card>;
```

- Every part reads `--card-spacing`, so `size` changes all padding at once.
- `CardAction` sits at the top end of the header, beside the title.
- An image as the first or last child runs to the card's edges.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/card
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/card.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add cn
```

2. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Save the source in the [Source](#source) section as `components/ui/card.tsx`.

4. Update the import paths to match your project.

## Usage

### Header action

```tsx
<CardHeader>
    <CardTitle>Team members</CardTitle>
    <CardDescription>4 people</CardDescription>
    <CardAction>
        <Button variant="outline">Invite</Button>
    </CardAction>
</CardHeader>
```

### Larger

```tsx
<Card size="md">...</Card>
```

### Image

```tsx
<Card>
    <img src="/cover.jpg" alt="" className="aspect-video object-cover" />
    <CardHeader>...</CardHeader>
</Card>
```

## API reference

### Card

Accepts every native `<div>` attribute.

| Prop        | Type                | Default     | Description                                |
| ----------- | ------------------- | ----------- | ------------------------------------------ |
| `size`      | `"default" \| "md"` | `"default"` | Padding and title size.                    |
| `className` | `string`            | none        | Merged last, so its classes win conflicts. |

### CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter

Accept every native `<div>` attribute.

### Attributes

| Attribute          | Set on | Effect                 |
| ------------------ | ------ | ---------------------- |
| `data-slot="card"` | Root   | Set automatically.     |
| `data-size`        | Root   | Sets `--card-spacing`. |

## Variants

Card has no variants.

## Sizes

| Size      | Padding and gap | Title       |
| --------- | --------------- | ----------- |
| `default` | 20px            | `text-base` |
| `md`      | 24px            | `text-lg`   |

## Anatomy

| Part        | Value                                                                 | Purpose         |
| ----------- | --------------------------------------------------------------------- | --------------- |
| Root        | `rounded-xl bg-card shadow-skeuomorphic ring-1 ring-input ring-inset` | The surface.    |
| Title       | `font-medium text-foreground`                                         | Names the card. |
| Description | `text-sm text-muted-foreground`                                       | Explains it.    |
| Content     | `text-foreground/80`                                                  | Body.           |
| Footer      | `py-4`, 1px top hairline, `justify-end gap-3`                         | Actions.        |

## States

Card has no interactive states of its own.

## Required tokens

Card reads these CSS variables. The values are Gantry's theme.

```css
@theme inline {
    --color-card: var(--card);
    --color-card-foreground: var(--card-foreground);
    --color-foreground: var(--foreground);
    --color-muted-foreground: var(--muted-foreground);
    --color-border: var(--border);
    --color-input: var(--input);
    --shadow-skeuomorphic: inset 0 -2px 0 rgb(0 0 0 / 0.05), 0 1px 2px rgb(0 0 0 / 0.05);
}

:root {
    --foreground: #171717;
    --card: #fbfbfb;
    --card-foreground: var(--foreground);
    --muted-foreground: #171717b0;
    --border: #1717171f;
    --input: color-mix(in srgb, var(--foreground) 18%, transparent);
}

.dark {
    --foreground: #ececec;
    --card: #1a1a1a;
    --muted-foreground: #ecececa8;
}
```

## Differences from shadcn

| Topic   | shadcn                           | Gantry                                                    |
| ------- | -------------------------------- | --------------------------------------------------------- |
| Surface | `ring-foreground/10`, no shadow  | `ring-input`, `shadow-skeuomorphic`, as the install block |
| Sizes   | `sm` 12px, `default` 16px        | `default` 20px, `md` 24px                                 |
| Footer  | `bg-muted/50` band with a border | No band, a hairline and right-aligned actions             |
| Title   | `text-base`, `text-sm` at `sm`   | `text-base`, `text-lg` at `md`                            |

## Rules

- Do give a card one clear purpose.
- Do put the primary action last in the footer.
- Do not nest cards.

## Source

`components/ui/card.tsx`

```tsx
import { cn } from "cn";
import type { ComponentProps } from "react";

function Card({
    className,
    size = "default",
    ...props
}: ComponentProps<"div"> & { size?: "default" | "md" }) {
    return (
        <div
            data-slot="card"
            data-size={size}
            className={cn(
                "group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-xl bg-card py-(--card-spacing) text-sm text-card-foreground shadow-skeuomorphic ring-1 ring-input [--card-spacing:--spacing(5)] ring-inset has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=md]:[--card-spacing:--spacing(6)] *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl",
                className,
            )}
            {...props}
        />
    );
}

function CardHeader({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="card-header"
            className={cn(
                "group/card-header @container/card-header grid auto-rows-min items-start gap-1 px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto]",
                className,
            )}
            {...props}
        />
    );
}

function CardTitle({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="card-title"
            className={cn(
                "text-base font-medium text-foreground group-data-[size=md]/card:text-lg",
                className,
            )}
            {...props}
        />
    );
}

function CardDescription({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="card-description"
            className={cn("text-sm text-muted-foreground", className)}
            {...props}
        />
    );
}

function CardAction({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="card-action"
            className={cn(
                "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
                className,
            )}
            {...props}
        />
    );
}

function CardContent({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="card-content"
            className={cn("px-(--card-spacing) text-foreground/80", className)}
            {...props}
        />
    );
}

function CardFooter({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="card-footer"
            className={cn(
                "flex items-center justify-end gap-3 px-(--card-spacing) py-4 shadow-[inset_0_1px_0_0_var(--border)]",
                className,
            )}
            {...props}
        />
    );
}

export { Card, CardHeader, CardFooter, CardTitle, CardAction, CardDescription, CardContent };
```

## Links

- Interactive page: `/components/card`
- shadcn Card: https://ui.shadcn.com/docs/components/base/card
