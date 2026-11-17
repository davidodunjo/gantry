---
title: Spinner
description: Shows that something is loading. A shadcn-compatible Spinner with the Untitled UI look.
base: base
component: true
---

# Spinner

Shows that something is loading. Gantry's Spinner keeps shadcn's single `Spinner` export and draws Untitled UI's loading indicator: a rounded arc turning on a faint track, in a monochrome theme.

## Quick reference

```tsx
import { Spinner } from "@/components/ui/spinner";

<Spinner />;
```

- Renders an `<svg role="status" aria-label="Loading">`.
- 16px by default. Set the size with `className`.
- The arc uses `currentColor`, so `text-*` classes recolour it.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/spinner
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/spinner.json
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

3. Save the source in the [Source](#source) section as `components/ui/spinner.tsx`.

4. Update the import paths to match your project.

## Usage

### With a label

```tsx
<div className="flex flex-col items-center gap-4">
    <Spinner className="size-8" />
    <span className="text-sm font-medium text-foreground/80">Loading...</span>
</div>
```

### In a button

```tsx
<Button disabled>
    <Spinner data-icon="inline-start" />
    Saving
</Button>
```

### Line

```tsx
<Spinner variant="line" className="size-12" />
```

## API reference

### Spinner

Accepts every native `<svg>` attribute.

| Prop         | Type                  | Default     | Description                                |
| ------------ | --------------------- | ----------- | ------------------------------------------ |
| `variant`    | `"default" \| "line"` | `"default"` | Arc on a track, or a longer arc alone.     |
| `aria-label` | `string`              | `"Loading"` | What is loading.                           |
| `className`  | `string`              | none        | Merged last, so its classes win conflicts. |

### Attributes

| Attribute             | Set on | Effect             |
| --------------------- | ------ | ------------------ |
| `data-slot="spinner"` | SVG    | Set automatically. |
| `data-variant`        | SVG    | The variant.       |

## Variants

| Variant   | Look                                               | Untitled type  |
| --------- | -------------------------------------------------- | -------------- |
| `default` | Quarter arc over a track at 14% of the arc colour. | `line-simple`  |
| `line`    | Longer arc, no track.                              | `line-spinner` |

## Sizes

Spinner has no size prop. Untitled's sizes map to classes: `size-8` (32px), `size-12` (48px), `size-14` (56px) and `size-16` (64px). The default 16px fits inside a button or field.

## Anatomy

| Part  | Value                                                  | Purpose             |
| ----- | ------------------------------------------------------ | ------------------- |
| Track | 32-unit viewBox, radius 14, 4-unit stroke, 14% opacity | Full circle.        |
| Arc   | Same circle, `strokeDasharray="100"`, round caps       | Moving part.        |
| Spin  | `animate-spin`, `text-primary`                         | Rotation and color. |

## States

Spinner has one state. It turns once a second, linear, forever.

## Required tokens

Spinner reads this CSS variable. The value is Gantry's theme.

```css
@theme inline {
    --color-primary: var(--primary);
}

:root {
    --foreground: #171717;
    --primary: var(--foreground);
}

.dark {
    --foreground: #ececec;
}
```

## Differences from shadcn

| Topic    | shadcn               | Gantry                              |
| -------- | -------------------- | ----------------------------------- |
| Shape    | Lucide `Loader2Icon` | Arc on a track, from Untitled       |
| Variants | None                 | `default` and `line`, from Untitled |
| Color    | Inherits text color  | `text-primary`                      |
| Icons    | Lucide dependency    | Inline SVG, no icon dependency      |

## Rules

- Do set `aria-label` when the context names what is loading.
- Do use Progress, not a Spinner, when progress can be measured.
- Do not show a spinner for less than 300ms. Delay it to avoid a flash.

## Source

`components/ui/spinner.tsx`

```tsx
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps } from "react";

const spinnerVariants = cva("size-4 shrink-0 animate-spin text-primary", {
    variants: {
        variant: {
            default: "",
            line: "",
        },
    },
    defaultVariants: {
        variant: "default",
    },
});

function Spinner({
    className,
    variant = "default",
    ...props
}: ComponentProps<"svg"> & VariantProps<typeof spinnerVariants>) {
    return (
        <svg
            data-slot="spinner"
            data-variant={variant}
            role="status"
            aria-label="Loading"
            viewBox="0 0 32 32"
            fill="none"
            className={cn(spinnerVariants({ variant }), className)}
            {...props}
        >
            {variant === "default" && (
                <circle
                    cx="16"
                    cy="16"
                    r="14"
                    strokeWidth="4"
                    className="stroke-[color-mix(in_srgb,currentColor_14%,transparent)]"
                />
            )}
            <circle
                cx="16"
                cy="16"
                r="14"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="100"
                strokeDashoffset={variant === "default" ? 75 : 40}
            />
        </svg>
    );
}

export { Spinner, spinnerVariants };
```

## Links

- Interactive page: `/components/spinner`
- shadcn Spinner: https://ui.shadcn.com/docs/components/base/spinner
