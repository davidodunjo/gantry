---
title: Progress
description: Shows how much of a task is complete. A shadcn-compatible Progress with the Untitled UI look.
base: base
component: true
---

# Progress

Shows how much of a task is complete. Gantry's Progress keeps shadcn's five part exports, built on Base UI, and applies Untitled UI's 8px bar in a monochrome theme.

## Quick reference

```tsx
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress";

<Progress value={50}>
    <ProgressLabel>Uploading</ProgressLabel>
    <ProgressValue />
</Progress>;
```

- `value` is required. `null` means indeterminate and shows an empty track.
- `Progress` renders its own track and indicator after its children.
- Without a `ProgressLabel`, pass `aria-label`.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/progress
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/progress.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add @base-ui/react cn motion
```

2. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Save the source in the [Source](#source) section as `components/ui/progress.tsx`.

4. Update the import paths to match your project.

## Usage

### Bar only

```tsx
<Progress value={50} aria-label="Uploading" />
```

### With a label and value

```tsx
<Progress value={50}>
    <ProgressLabel>Uploading</ProgressLabel>
    <ProgressValue />
</Progress>
```

### Floating value

`floating="top"` or `floating="bottom"` puts the value in a card that rides the end of the fill, on the same spring as the bar. Leave room above or below the bar for it.

```tsx
<Progress value={50} aria-label="Uploading">
    <ProgressValue floating="top" />
</Progress>
```

### Custom value text

```tsx
<Progress value={3} max={8}>
    <ProgressLabel>Steps</ProgressLabel>
    <ProgressValue>{(_formatted, value) => `${value} of 8`}</ProgressValue>
</Progress>
```

## API reference

### Progress

Accepts every prop of Base UI's `Progress.Root`.

| Prop               | Type                                                   | Default  | Description                                |
| ------------------ | ------------------------------------------------------ | -------- | ------------------------------------------ |
| `value`            | `number \| null`                                       | required | Current value. `null` is indeterminate.    |
| `min`              | `number`                                               | `0`      | Minimum value.                             |
| `max`              | `number`                                               | `100`    | Maximum value.                             |
| `format`           | `Intl.NumberFormatOptions`                             | none     | Formats the value.                         |
| `locale`           | `Intl.LocalesArgument`                                 | runtime  | Locale used to format the value.           |
| `getAriaValueText` | `(formatted: string, value: number \| null) => string` | none     | Text alternative for screen readers.       |
| `className`        | `string`                                               | none     | Merged last, so its classes win conflicts. |

### ProgressLabel

Accepts every prop of Base UI's `Progress.Label`. Names the bar for screen readers.

### ProgressValue

Accepts every prop of Base UI's `Progress.Value`, except that `children` is a function or `null`.

| Prop       | Type                                                                      | Default | Description                                        |
| ---------- | ------------------------------------------------------------------------- | ------- | -------------------------------------------------- |
| `children` | `null \| (formatted: string \| null, value: number \| null) => ReactNode` | none    | Replaces the text.                                 |
| `floating` | `"top" \| "bottom"`                                                       | none    | Floats the value in a card at the end of the fill. |

### ProgressTrack, ProgressIndicator

Accept every prop of Base UI's `Progress.Track` and `Progress.Indicator`. `Progress` renders both, so use them only to restyle a custom composition.

### Attributes

| Attribute                        | Set on    | Effect                           |
| -------------------------------- | --------- | -------------------------------- |
| `data-slot="progress"`           | Root      | Set automatically.               |
| `data-slot="progress-track"`     | Track     | Set automatically.               |
| `data-slot="progress-indicator"` | Indicator | Set automatically.               |
| `data-slot="progress-label"`     | Label     | Set automatically.               |
| `data-slot="progress-value"`     | Value     | Set automatically.               |
| `data-progressing`               | All parts | Present while under the maximum. |
| `data-complete`                  | All parts | Present at the maximum.          |
| `data-indeterminate`             | All parts | Present when `value` is `null`.  |

## Variants

Progress has no variants.

## Sizes

Progress has one size, an 8px bar. Untitled has no other.

## Anatomy

| Part      | Value                                       | Purpose             |
| --------- | ------------------------------------------- | ------------------- |
| Track     | `h-2`, `rounded-md`, `bg-input`             | Remaining work.     |
| Indicator | `bg-primary`, `rounded-md`                  | Completed work.     |
| Label     | `text-sm font-medium`, `text-foreground/80` | Names the task.     |
| Value     | Label style, `ms-auto`, `tabular-nums`      | Current percentage. |

## States

| State         | Treatment                                                         |
| ------------- | ----------------------------------------------------------------- |
| Progressing   | Indicator slides to `value` on a Motion spring, 500ms, no bounce. |
| Complete      | Indicator fills the track.                                        |
| Indeterminate | Empty track. Nothing animates.                                    |

## Required tokens

Progress reads these CSS variables. The values are Gantry's theme.

```css
@theme inline {
    --color-primary: var(--primary);
    --color-foreground: var(--foreground);
    --color-input: var(--input);
}

:root {
    --foreground: #171717;
    --primary: var(--foreground);
    --input: color-mix(in srgb, var(--foreground) 18%, transparent);
}

.dark {
    --foreground: #ececec;
}
```

## Differences from shadcn

| Topic      | shadcn           | Gantry                                                     |
| ---------- | ---------------- | ---------------------------------------------------------- |
| Bar height | 4px              | 8px, from Untitled                                         |
| Track      | `bg-muted`       | `bg-input`, for contrast                                   |
| Radius     | Full             | `rounded-md`                                               |
| Text       | Mixed colors     | Both `text-foreground/80`                                  |
| Gap        | `gap-3`          | `gap-2`, from Untitled                                     |
| Value      | Inline only      | Inline, or floating above or below the fill, from Untitled |
| Animation  | `transition-all` | Motion spring on `transform`, so the bar fills and drains  |

## Rules

- Do give every bar a `ProgressLabel` or an `aria-label`.
- Do pass a number between `min` and `max`.
- Do not render `ProgressTrack` inside `Progress`. It already has one.

## Source

`components/ui/progress.tsx`

```tsx
import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import { cn } from "cn";
import { type HTMLMotionProps, motion } from "motion/react";
import { createContext, useContext } from "react";

const fillTransition = { type: "spring", bounce: 0, duration: 0.5 } as const;

const ProgressPercentContext = createContext<number | null>(null);

function Progress({
    className,
    children,
    value,
    min = 0,
    max = 100,
    ...props
}: ProgressPrimitive.Root.Props) {
    const percent = value === null ? null : ((value - min) / (max - min)) * 100;

    return (
        <ProgressPercentContext value={percent}>
            <ProgressPrimitive.Root
                value={value}
                min={min}
                max={max}
                data-slot="progress"
                className={cn("relative flex flex-wrap gap-2", className)}
                {...props}
            >
                {children}
                <ProgressTrack>
                    <ProgressIndicator />
                </ProgressTrack>
            </ProgressPrimitive.Root>
        </ProgressPercentContext>
    );
}

function ProgressTrack({ className, ...props }: ProgressPrimitive.Track.Props) {
    return (
        <ProgressPrimitive.Track
            className={cn(
                "relative flex h-2 w-full items-center overflow-hidden rounded-md bg-input rtl:-scale-x-100",
                className,
            )}
            data-slot="progress-track"
            {...props}
        />
    );
}

function ProgressIndicator({ className, ...props }: ProgressPrimitive.Indicator.Props) {
    return (
        <ProgressPrimitive.Indicator
            data-slot="progress-indicator"
            className={cn("h-full rounded-md bg-primary", className)}
            render={({ style, ...indicatorProps }) => (
                <motion.div
                    {...(indicatorProps as HTMLMotionProps<"div">)}
                    style={{ ...style, width: "100%" }}
                    initial={false}
                    animate={{ x: `${Number.parseFloat(String(style?.width ?? 0)) - 100}%` }}
                    transition={fillTransition}
                />
            )}
            {...props}
        />
    );
}

function ProgressLabel({ className, ...props }: ProgressPrimitive.Label.Props) {
    return (
        <ProgressPrimitive.Label
            className={cn("text-sm font-medium text-foreground/80", className)}
            data-slot="progress-label"
            {...props}
        />
    );
}

function ProgressValue({
    className,
    floating,
    ...props
}: ProgressPrimitive.Value.Props & { floating?: "top" | "bottom" }) {
    const percent = useContext(ProgressPercentContext);
    const placementClassName = {
        inline: "ms-auto text-sm",
        top: "absolute -top-2 -translate-x-1/2 -translate-y-full rounded-lg bg-card px-3 py-2 text-xs font-medium shadow-lg ring-1 ring-border ring-inset",
        bottom: "absolute -bottom-2 -translate-x-1/2 translate-y-full rounded-lg bg-card px-3 py-2 text-xs font-medium shadow-lg ring-1 ring-border ring-inset",
    }[floating ?? "inline"];

    return (
        <ProgressPrimitive.Value
            className={cn(
                "font-medium text-foreground/80 tabular-nums",
                placementClassName,
                className,
            )}
            data-slot="progress-value"
            render={
                floating ? (
                    <motion.span
                        initial={false}
                        animate={{ insetInlineStart: `${percent ?? 0}%` }}
                        transition={fillTransition}
                    />
                ) : undefined
            }
            {...props}
        />
    );
}

export { Progress, ProgressTrack, ProgressIndicator, ProgressLabel, ProgressValue };
```

## Links

- Interactive page: `/components/progress`
- Base UI Progress: https://base-ui.com/react/components/progress
- shadcn Progress: https://ui.shadcn.com/docs/components/base/progress
