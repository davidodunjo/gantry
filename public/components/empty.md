---
title: Empty
description: Explains why there is nothing to show yet. A shadcn-compatible Empty with the Untitled UI look.
base: base
component: true
---

# Empty

Explains why there is nothing to show yet. Gantry's Empty keeps shadcn's six exports and applies Untitled UI's empty state: a featured icon on faint concentric rings, a medium title, a short description and a row of actions.

## Quick reference

```tsx
import { Plus, SearchLg } from "@untitledui/icons";
import { Button } from "@/components/ui/button";
import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";

<Empty>
    <EmptyHeader>
        <EmptyMedia variant="icon">
            <SearchLg />
        </EmptyMedia>
        <EmptyTitle>No projects found</EmptyTitle>
        <EmptyDescription>Nothing matches your search. Try another term.</EmptyDescription>
    </EmptyHeader>
    <EmptyContent>
        <Button variant="outline">Clear search</Button>
        <Button>
            <Plus data-icon="inline-start" />
            New project
        </Button>
    </EmptyContent>
</Empty>;
```

- `EmptyMedia` goes inside `EmptyHeader`, above the title.
- Put the safe action first in `EmptyContent`.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/empty
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/empty.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add class-variance-authority cn
```

2. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Save the source in the [Source](#source) section as `components/ui/empty.tsx`.

4. Update the import paths to match your project.

## Usage

### Without media

```tsx
<Empty>
    <EmptyHeader>
        <EmptyTitle>No messages</EmptyTitle>
        <EmptyDescription>New messages appear here.</EmptyDescription>
    </EmptyHeader>
</Empty>
```

### Avatar or image

The `default` media variant adds no frame, so it fits an Avatar or an illustration.

```tsx
<EmptyMedia>
    <Avatar size="xl">...</Avatar>
</EmptyMedia>
```

### Link in the description

```tsx
<EmptyDescription>
    Read the <a href="/docs">setup guide</a>.
</EmptyDescription>
```

## API reference

### Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyContent

Accept every native `<div>` attribute.

### EmptyMedia

Accepts every native `<div>` attribute.

| Prop        | Type                  | Default     | Description                                |
| ----------- | --------------------- | ----------- | ------------------------------------------ |
| `variant`   | `"default" \| "icon"` | `"default"` | `icon` frames an icon on concentric rings. |
| `className` | `string`              | none        | Merged last, so its classes win conflicts. |

### Attributes

| Attribute                | Set on | Effect             |
| ------------------------ | ------ | ------------------ |
| `data-slot="empty"`      | Root   | Set automatically. |
| `data-slot="empty-icon"` | Media  | Set automatically. |
| `data-variant`           | Media  | Mirrors `variant`. |

## Variants

| Variant   | Look                                                                                                               |
| --------- | ------------------------------------------------------------------------------------------------------------------ |
| `default` | No frame.                                                                                                          |
| `icon`    | 48px card, 10px radius, skeuomorphic shadow, 24px icon, rings fading out behind it. From Untitled's featured icon. |

## Sizes

Empty has one size, from Untitled: 24px between header and actions, header text capped at 352px, 12px between actions.

## Anatomy

| Part        | Value                                                  | Purpose                    |
| ----------- | ------------------------------------------------------ | -------------------------- |
| Root        | `flex-col items-center gap-6 text-center`              | Centers the state.         |
| Header      | `max-w-88 gap-1`                                       | Media, title and text.     |
| Media       | `mb-3`, `icon`: `size-12 rounded-[10px] bg-card`       | Shows what is empty.       |
| Rings       | `before:` repeating radial gradient every 24px, masked | Draws the eye to the icon. |
| Title       | `text-base font-medium text-foreground`                | Names the state.           |
| Description | `text-sm text-muted-foreground`                        | Says what to do.           |
| Content     | `flex-row flex-wrap gap-3`                             | Actions.                   |

## States

Empty has no interactive states of its own.

## Required tokens

Empty reads these CSS variables. The values are Gantry's theme.

```css
@theme inline {
    --color-card: var(--card);
    --color-foreground: var(--foreground);
    --color-muted-foreground: var(--muted-foreground);
    --color-border: var(--border);
    --color-input: var(--input);
    --shadow-skeuomorphic: inset 0 -2px 0 rgb(0 0 0 / 0.05), 0 1px 2px rgb(0 0 0 / 0.05);
}

:root {
    --foreground: #171717;
    --card: #fbfbfb;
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

| Topic   | shadcn                        | Gantry                                                             |
| ------- | ----------------------------- | ------------------------------------------------------------------ |
| Root    | Dashed border, `p-6`, `gap-4` | No border or padding, `gap-6`, from Untitled                       |
| Icon    | 32px muted square, 16px icon  | 48px skeuomorphic card, 24px icon, concentric rings, from Untitled |
| Title   | `text-sm`                     | `text-base`, from Untitled                                         |
| Actions | Stacked column                | Row with `gap-3`, from Untitled                                    |

## Rules

- Do say why the area is empty and what to do next.
- Do keep the description to one or two short sentences.
- Do not show more than two actions.

## Source

`components/ui/empty.tsx`

```tsx
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps } from "react";

function Empty({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="empty"
            className={cn(
                "flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-6 text-center text-balance",
                className,
            )}
            {...props}
        />
    );
}

function EmptyHeader({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="empty-header"
            className={cn("flex max-w-88 flex-col items-center gap-1", className)}
            {...props}
        />
    );
}

const emptyMediaVariants = cva(
    "relative isolate mb-3 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0",
    {
        variants: {
            variant: {
                default: "",
                icon: "size-12 rounded-[10px] bg-card text-foreground/55 shadow-skeuomorphic ring-1 ring-input ring-inset before:pointer-events-none before:absolute before:top-1/2 before:left-1/2 before:-z-10 before:size-60 before:-translate-1/2 before:rounded-full before:bg-[repeating-radial-gradient(circle,transparent_0_23px,var(--border)_23px_24px)] before:mask-[radial-gradient(circle,black_20%,transparent_70%)] [&_svg:not([class*='size-'])]:size-6",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    },
);

function EmptyMedia({
    className,
    variant = "default",
    ...props
}: ComponentProps<"div"> & VariantProps<typeof emptyMediaVariants>) {
    return (
        <div
            data-slot="empty-icon"
            data-variant={variant}
            className={cn(emptyMediaVariants({ variant, className }))}
            {...props}
        />
    );
}

function EmptyTitle({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="empty-title"
            className={cn("text-base font-medium text-foreground", className)}
            {...props}
        />
    );
}

function EmptyDescription({ className, ...props }: ComponentProps<"p">) {
    return (
        <div
            data-slot="empty-description"
            className={cn(
                "text-sm text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-foreground",
                className,
            )}
            {...props}
        />
    );
}

function EmptyContent({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="empty-content"
            className={cn(
                "flex w-full max-w-sm min-w-0 flex-row flex-wrap items-center justify-center gap-3 text-sm text-balance",
                className,
            )}
            {...props}
        />
    );
}

export { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyContent, EmptyMedia };
```

## Links

- Interactive page: `/components/empty`
- shadcn Empty: https://ui.shadcn.com/docs/components/base/empty
