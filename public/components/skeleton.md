---
title: Skeleton
description: Holds the shape of content while it loads. A shadcn-compatible Skeleton with a shimmer.
base: base
component: true
---

# Skeleton

Holds the shape of content while it loads. Gantry's Skeleton keeps shadcn's single export and adds a soft shimmer that sweeps across the block. It is hidden from screen readers.

## Quick reference

```tsx
import { Skeleton } from "@/components/ui/skeleton";

<div className="flex items-center gap-3">
    <Skeleton className="size-10 rounded-full" />
    <div className="grid gap-2">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-4 w-28" />
    </div>
</div>;
```

- Size and shape come from `className`.
- The shimmer stops when the user prefers reduced motion.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/skeleton
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/skeleton.json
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

2. Add the design tokens and the `shimmer` animation in the [Required tokens](#required-tokens) section to your global CSS.

3. Save the source in the [Source](#source) section as `components/ui/skeleton.tsx`.

4. Update the import paths to match your project.

## Usage

### Card

```tsx
<div className="grid w-64 gap-3">
    <Skeleton className="h-24 w-full rounded-xl" />
    <Skeleton className="h-4 w-3/4" />
    <Skeleton className="h-4 w-1/2" />
</div>
```

### Announcing the load

Skeleton has `aria-hidden`. Mark the region that is loading instead.

```tsx
<div aria-busy="true" aria-live="polite">
    <Skeleton className="h-4 w-40" />
</div>
```

## API reference

### Skeleton

Accepts every native `<div>` attribute.

| Prop        | Type     | Default | Description                                |
| ----------- | -------- | ------- | ------------------------------------------ |
| `className` | `string` | none    | Merged last, so its classes win conflicts. |

### Attributes

| Attribute              | Set on | Effect                        |
| ---------------------- | ------ | ----------------------------- |
| `data-slot="skeleton"` | Root   | Set automatically.            |
| `aria-hidden="true"`   | Root   | Hides it from screen readers. |

## Variants

Skeleton has no variants.

## Sizes

Skeleton has no sizes. Set width, height and radius with `className`.

## Anatomy

| Part    | Value                                                        | Purpose                |
| ------- | ------------------------------------------------------------ | ---------------------- |
| Block   | `rounded-md bg-secondary`, `overflow-hidden`                 | Stands in for content. |
| Shimmer | `before:` gradient, foreground at 6%, `animate-shimmer` 1.6s | Shows that it is live. |

## States

| State          | Treatment                  |
| -------------- | -------------------------- |
| Default        | The shimmer sweeps across. |
| Reduced motion | The shimmer is hidden.     |

## Required tokens

Skeleton reads these CSS variables and the `shimmer` animation. The values are Gantry's theme.

```css
@theme inline {
    --color-secondary: var(--secondary);
    --color-foreground: var(--foreground);
}

@theme {
    --animate-shimmer: shimmer 1.6s ease-in-out infinite;

    @keyframes shimmer {
        from {
            transform: translateX(-100%);
        }
        to {
            transform: translateX(100%);
        }
    }
}

:root {
    --foreground: #171717;
    --secondary: #1717170d;
}

.dark {
    --foreground: #ececec;
    --secondary: #ececec12;
}
```

## Differences from shadcn

| Topic     | shadcn                 | Gantry                                 |
| --------- | ---------------------- | -------------------------------------- |
| Fill      | `bg-muted`             | `bg-secondary`                         |
| Animation | `animate-pulse`        | A 1.6s shimmer, off for reduced motion |
| A11y      | Read by screen readers | `aria-hidden`                          |

## Rules

- Do match the skeleton to the shape of the content it replaces.
- Do mark the loading region with `aria-busy`.
- Do not show skeletons for loads under about 300ms.

## Source

`components/ui/skeleton.tsx`

```tsx
import { cn } from "cn";
import type { ComponentProps } from "react";

function Skeleton({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="skeleton"
            aria-hidden="true"
            className={cn(
                "relative isolate overflow-hidden rounded-md bg-secondary before:absolute before:inset-0 before:animate-shimmer before:bg-linear-to-r before:from-transparent before:via-[color-mix(in_srgb,var(--foreground)_6%,transparent)] before:to-transparent motion-reduce:before:hidden",
                className,
            )}
            {...props}
        />
    );
}

export { Skeleton };
```

## Links

- Interactive page: `/components/skeleton`
- shadcn Skeleton: https://ui.shadcn.com/docs/components/base/skeleton
