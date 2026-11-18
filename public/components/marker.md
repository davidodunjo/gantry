---
title: Marker
description: Labels a point in a feed, such as a day. A shadcn-compatible Marker with the Untitled UI look.
base: base
component: true
---

# Marker

Labels a point in a feed, such as a day, an unread line or a status change. Gantry's Marker keeps shadcn's three parts and takes the day divider from Untitled UI's messaging: 14px medium text, a 16px icon and 8px gaps.

## Quick reference

```tsx
import { Calendar } from "@untitledui/icons";
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";

<Marker variant="separator">
    <MarkerIcon>
        <Calendar />
    </MarkerIcon>
    <MarkerContent>Today</MarkerContent>
</Marker>;
```

- Default variant: `default`, a plain label. `separator` centres it between two lines, and `border` underlines the row.
- Renders a `<div>`. Use `render` to make it a link or a heading.
- `MarkerIcon` is `aria-hidden`.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/marker
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/marker.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add @base-ui/react class-variance-authority cn @untitledui/icons
```

2. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Save the source in the [Source](#source) section as `components/ui/marker.tsx`.

4. Update the import paths to match your project.

## Usage

### Day divider

```tsx
<Marker variant="separator">
    <MarkerContent>Yesterday</MarkerContent>
</Marker>
```

### Section heading

```tsx
<Marker variant="border" render={<h3 />}>
    <MarkerContent>Pinned</MarkerContent>
</Marker>
```

### With a link

A link inside `MarkerContent`, or a Marker rendered as a link, is underlined and darkens on hover.

```tsx
<Marker>
    <MarkerIcon>
        <ArrowDown />
    </MarkerIcon>
    <MarkerContent>
        3 new messages. <a href="#latest">Jump to latest</a>
    </MarkerContent>
</Marker>
```

## API reference

### Marker

Accepts every native `<div>` attribute.

| Prop        | Type                                   | Default     | Description                                |
| ----------- | -------------------------------------- | ----------- | ------------------------------------------ |
| `variant`   | `"default" \| "separator" \| "border"` | `"default"` | Layout around the label.                   |
| `render`    | `ReactElement \| function`             | none        | Replaces the `<div>`, such as with `<a>`.  |
| `className` | `string`                               | none        | Merged last, so its classes win conflicts. |

### MarkerIcon, MarkerContent

Each accepts every native `<span>` attribute.

### Attributes

| Attribute                    | Set on  | Effect                            |
| ---------------------------- | ------- | --------------------------------- |
| `data-slot="marker"`         | Root    | Set automatically.                |
| `data-variant`               | Root    | Set automatically from `variant`. |
| `data-slot="marker-icon"`    | Icon    | Set automatically, `aria-hidden`. |
| `data-slot="marker-content"` | Content | Set automatically.                |

## Variants

| Variant     | Use for                     | Look                                                   |
| ----------- | --------------------------- | ------------------------------------------------------ |
| `default`   | Inline status lines.        | Icon and label, start-aligned.                         |
| `separator` | Day and unread dividers.    | Label centred between two `bg-border` lines, 8px gaps. |
| `border`    | Section headings in a list. | `border-b`, 8px bottom padding.                        |

## Sizes

Marker has one size: 14px `font-medium` text in `text-muted-foreground`, a 16px icon in `text-foreground/40`, 8px gaps and a 20px minimum height, as Untitled's day divider.

## Anatomy

```text
Marker
├── MarkerIcon (optional)
│   └── svg
└── MarkerContent
```

## States

| State      | Look                                                               |
| ---------- | ------------------------------------------------------------------ |
| Link hover | Text turns `text-foreground` and the underline darkens over 100ms. |
| Link focus | 2px `outline-ring`, offset 2px.                                    |

## Required tokens

```css
@theme inline {
    --color-foreground: var(--foreground);
    --color-muted-foreground: var(--muted-foreground);
    --color-border: var(--border);
    --color-ring: var(--ring);
}

:root {
    --foreground: #171717;
    --muted-foreground: #171717b0;
    --border: #1717171f;
    --ring: var(--muted-foreground);
}

.dark {
    --foreground: #ececec;
    --muted-foreground: #ecececa8;
    --border: #ececec24;
}
```

## Differences from shadcn

| Topic   | shadcn                           | Gantry                                                     |
| ------- | -------------------------------- | ---------------------------------------------------------- |
| Type    | 14px regular                     | 14px medium, as Untitled's day divider                     |
| Icon    | 16px, text colour                | 16px, `text-foreground/40`                                 |
| Links   | Underline on hover               | Soft underline that darkens on hover, with a focus outline |
| Exports | Three parts and `markerVariants` | The same                                                   |
| Icons   | `lucide-react`                   | `@untitledui/icons`                                        |

## Rules

- Do keep the label short: a day, a count or a few words.
- Do use `render={<h3 />}` when a marker heads a section.
- Do not put buttons in a marker. Use Item for rows with actions.
- Do not import icons from `lucide-react`.

## Source

`components/ui/marker.tsx`

```tsx
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps } from "react";

const markerVariants = cva(
    "group/marker relative flex min-h-5 w-full items-center gap-2 text-start text-sm leading-5 font-medium text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:text-foreground/40 [&_svg:not([class*='size-'])]:size-4 [a]:rounded [a]:underline [a]:decoration-foreground/25 [a]:underline-offset-3 [a]:transition-[color,text-decoration-color] [a]:duration-feedback [a]:ease-feedback [a]:hover:text-foreground [a]:hover:decoration-foreground/50 [a]:focus-visible:outline-2 [a]:focus-visible:outline-offset-2 [a]:focus-visible:outline-ring",
    {
        variants: {
            variant: {
                default: "",
                separator:
                    "gap-2 before:h-px before:min-w-0 before:flex-1 before:bg-border after:h-px after:min-w-0 after:flex-1 after:bg-border",
                border: "border-b border-border pb-2",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    },
);

function Marker({
    className,
    variant = "default",
    render,
    ...props
}: useRender.ComponentProps<"div"> & VariantProps<typeof markerVariants>) {
    return useRender({
        defaultTagName: "div",
        props: mergeProps<"div">({ className: cn(markerVariants({ variant }), className) }, props),
        render,
        state: { slot: "marker", variant },
    });
}

function MarkerIcon({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="marker-icon"
            aria-hidden="true"
            className={cn(
                "inline-flex size-4 shrink-0 items-center justify-center [&_svg:not([class*='size-'])]:size-4",
                className,
            )}
            {...props}
        />
    );
}

function MarkerContent({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="marker-content"
            className={cn(
                "min-w-0 wrap-break-word group-data-[variant=separator]/marker:flex-none group-data-[variant=separator]/marker:text-center *:[a]:rounded *:[a]:underline *:[a]:decoration-foreground/25 *:[a]:underline-offset-3 *:[a]:transition-[color,text-decoration-color] *:[a]:duration-feedback *:[a]:ease-feedback *:[a]:hover:text-foreground *:[a]:hover:decoration-foreground/50 *:[a]:focus-visible:outline-2 *:[a]:focus-visible:outline-offset-2 *:[a]:focus-visible:outline-ring",
                className,
            )}
            {...props}
        />
    );
}

export { Marker, MarkerIcon, MarkerContent, markerVariants };
```

## Links

- Interactive page: `/components/marker`
- shadcn Marker: https://ui.shadcn.com/docs/components/base/marker
