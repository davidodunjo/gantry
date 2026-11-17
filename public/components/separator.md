---
title: Separator
description: Divides content with a thin line. A shadcn-compatible Separator in Gantry's theme.
base: base
component: true
---

# Separator

Divides content with a thin line. Gantry's Separator keeps shadcn's single export, built on Base UI, and draws a 1px line in the border color, horizontal or vertical.

## Quick reference

```tsx
import { Separator } from "@/components/ui/separator";

<Separator className="my-4" />

<div className="flex h-5 items-center gap-4">
    <span>Docs</span>
    <Separator orientation="vertical" />
    <span>Source</span>
</div>;
```

- A horizontal separator fills its container's width.
- A vertical separator stretches to its row's height, so give the row a height.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/separator
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/separator.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add @base-ui/react cn
```

2. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Save the source in the [Source](#source) section as `components/ui/separator.tsx`.

4. Update the import paths to match your project.

## Usage

### Shorter line

A width class wins over the default `w-full`.

```tsx
<Separator className="w-24" />
```

### In a menu or card

```tsx
<CardContent>...</CardContent>
<Separator />
<CardContent>...</CardContent>
```

## API reference

### Separator

Accepts every prop of Base UI's `Separator`.

| Prop          | Type                         | Default        | Description                                |
| ------------- | ---------------------------- | -------------- | ------------------------------------------ |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Direction of the line.                     |
| `className`   | `string`                     | none           | Merged last, so its classes win conflicts. |

### Attributes

| Attribute                          | Set on | Effect                 |
| ---------------------------------- | ------ | ---------------------- |
| `data-slot="separator"`            | Root   | Set automatically.     |
| `role="separator"`                 | Root   | Set by Base UI.        |
| `aria-orientation`                 | Root   | Mirrors `orientation`. |
| `data-horizontal`, `data-vertical` | Root   | Switch the dimensions. |

## Variants

Separator has no variants.

## Sizes

Separator is 1px thick.

## Anatomy

| Part | Value                                                       | Purpose          |
| ---- | ----------------------------------------------------------- | ---------------- |
| Line | `bg-border`, `h-px w-full`, or `w-px self-stretch` vertical | Divides content. |

## States

Separator has no states.

## Required tokens

Separator reads this CSS variable. The values are Gantry's theme.

```css
@theme inline {
    --color-border: var(--border);
}

:root {
    --border: #1717171f;
}

.dark {
    --border: #ececec24;
}
```

## Differences from shadcn

| Topic | shadcn                   | Gantry                                               |
| ----- | ------------------------ | ---------------------------------------------------- |
| Width | `data-horizontal:w-full` | Plain `w-full`, so a width class in `className` wins |

## Rules

- Do use spacing before reaching for a separator.
- Do not use a separator as the only cue that two regions differ.

## Source

`components/ui/separator.tsx`

```tsx
import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";
import { cn } from "cn";

function Separator({ className, orientation = "horizontal", ...props }: SeparatorPrimitive.Props) {
    return (
        <SeparatorPrimitive
            data-slot="separator"
            orientation={orientation}
            className={cn(
                "h-px w-full shrink-0 bg-border data-vertical:h-auto data-vertical:w-px data-vertical:self-stretch",
                className,
            )}
            {...props}
        />
    );
}

export { Separator };
```

## Links

- Interactive page: `/components/separator`
- Base UI Separator: https://base-ui.com/react/components/separator
- shadcn Separator: https://ui.shadcn.com/docs/components/base/separator
