---
title: Aspect Ratio
description: Holds content to a set width and height ratio. A shadcn-compatible Aspect Ratio.
base: base
component: true
---

# Aspect Ratio

Holds content to a set width and height ratio. Gantry's Aspect Ratio is shadcn's single `div`, with no styling of its own.

## Quick reference

```tsx
import { AspectRatio } from "@/components/ui/aspect-ratio";

<AspectRatio ratio={16 / 9} className="overflow-hidden rounded-xl">
    <img src="/cover.jpg" alt="Team offsite" className="size-full object-cover" />
</AspectRatio>;
```

- `ratio` is required, and is width divided by height.
- The element takes its width from its container or `className`.
- Add `overflow-hidden` and a radius when the content should be clipped.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/aspect-ratio
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/aspect-ratio.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependency.

```bash
bun add cn
```

2. Save the source in the [Source](#source) section as `components/ui/aspect-ratio.tsx`.

3. Update the import paths to match your project.

## Usage

### Square

```tsx
<AspectRatio ratio={1} className="w-40">
    ...
</AspectRatio>
```

### Fit an image

```tsx
<AspectRatio ratio={4 / 3}>
    <img src="/photo.jpg" alt="Product" className="size-full object-cover" />
</AspectRatio>
```

## API reference

### AspectRatio

Accepts every native `<div>` attribute.

| Prop        | Type     | Default | Description                                |
| ----------- | -------- | ------- | ------------------------------------------ |
| `ratio`     | `number` | none    | Width divided by height. Required.         |
| `className` | `string` | none    | Merged last, so its classes win conflicts. |

### Attributes

| Attribute                  | Set on | Effect             |
| -------------------------- | ------ | ------------------ |
| `data-slot="aspect-ratio"` | Root   | Set automatically. |

## Variants

Aspect Ratio has no variants.

## Sizes

Aspect Ratio has no sizes. Its width comes from its parent or `className`, and `ratio` sets its height.

## Anatomy

```text
AspectRatio
└── Your content
```

## States

Aspect Ratio has no states.

## Required tokens

Aspect Ratio reads no design tokens.

## Differences from shadcn

Gantry's Aspect Ratio matches shadcn's.

## Rules

- Do pass `ratio` as a division, such as `16 / 9`, so it reads like the ratio it is.
- Do give images `size-full object-cover`.
- Do not set a height on the element. `ratio` sets it.

## Source

`components/ui/aspect-ratio.tsx`

```tsx
import { cn } from "cn";
import type { ComponentProps, CSSProperties } from "react";

function AspectRatio({ ratio, className, ...props }: ComponentProps<"div"> & { ratio: number }) {
    return (
        <div
            data-slot="aspect-ratio"
            style={{ "--ratio": ratio } as CSSProperties}
            className={cn("relative aspect-(--ratio)", className)}
            {...props}
        />
    );
}

export { AspectRatio };
```

## Links

- Interactive page: `/components/aspect-ratio`
- shadcn Aspect Ratio: https://ui.shadcn.com/docs/components/base/aspect-ratio
