---
title: Slider
description: Picks a value or a range by dragging. A shadcn-compatible Slider with the Untitled UI look.
base: base
component: true
---

# Slider

Picks a value or a range by dragging. Gantry's Slider keeps shadcn's single `Slider` export, built on Base UI, and applies Untitled UI's 8px track and 24px handle in a monochrome theme. A click or a key press glides the handle and fill on a Motion spring. A drag follows the pointer with no lag.

## Quick reference

```tsx
import { Slider } from "@/components/ui/slider";

<Slider defaultValue={[0, 25]} aria-label="Price" className="w-80" />;
```

- An array value renders one handle per entry. Two entries make a range.
- A number renders one handle.
- Give the slider an `aria-label` or wrap it with a label.
- `valueLabel` shows each handle's value, above in a card or below as text.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/slider
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/slider.json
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

3. Save the source in the [Source](#source) section as `components/ui/slider.tsx`.

4. Update the import paths to match your project.

## Usage

### Single value

```tsx
<Slider defaultValue={50} aria-label="Volume" />
```

### Range

```tsx
<Slider defaultValue={[20, 80]} aria-label="Price" />
```

### Value label

`valueLabel="top"` floats each value in a card above its handle, as Untitled's `top-floating` does. `valueLabel="bottom"` puts plain text under the handle. The text uses `format` and `locale`, so pass a format for units. Leave room above or below the slider.

```tsx
<Slider
    defaultValue={[0, 25]}
    valueLabel="top"
    format={{ style: "unit", unit: "percent" }}
    aria-label="Price"
/>
```

### Controlled

```tsx
const [value, setValue] = useState([25, 75]);

<Slider value={value} onValueChange={setValue} aria-label="Price" />;
```

### Vertical

```tsx
<Slider defaultValue={40} orientation="vertical" aria-label="Volume" />
```

## API reference

### Slider

Accepts every prop of Base UI's `Slider.Root`.

| Prop                    | Type                                       | Default        | Description                                      |
| ----------------------- | ------------------------------------------ | -------------- | ------------------------------------------------ |
| `value`                 | `number \| readonly number[]`              | none           | Controlled value.                                |
| `defaultValue`          | `number \| readonly number[]`              | none           | Initial uncontrolled value.                      |
| `onValueChange`         | `(value, details) => void`                 | none           | Called on every change, including during a drag. |
| `onValueCommitted`      | `(value, details) => void`                 | none           | Called when a drag or key press ends.            |
| `min`                   | `number`                                   | `0`            | Minimum value.                                   |
| `max`                   | `number`                                   | `100`          | Maximum value.                                   |
| `step`                  | `number`                                   | `1`            | Arrow-key step.                                  |
| `largeStep`             | `number`                                   | `10`           | Page Up, Page Down and Shift+arrow step.         |
| `minStepsBetweenValues` | `number`                                   | `0`            | Minimum gap between range handles, in steps.     |
| `orientation`           | `"horizontal" \| "vertical"`               | `"horizontal"` | Direction of the track.                          |
| `disabled`              | `boolean`                                  | `false`        | Dims the slider and ignores input.               |
| `format`                | `Intl.NumberFormatOptions`                 | none           | Formats the value for `valueLabel` and readers.  |
| `locale`                | `Intl.LocalesArgument`                     | runtime        | Locale used to format the value.                 |
| `valueLabel`            | `"top" \| "bottom"`                        | none           | Shows each handle's value. Gantry only.          |
| `thumbAlignment`        | `"center" \| "edge" \| "edge-client-only"` | `"center"`     | Where the handle sits at the ends of the track.  |
| `name`                  | `string`                                   | none           | Field name for form submission.                  |
| `className`             | `string`                                   | none           | Merged last, so its classes win conflicts.       |

### Attributes

| Attribute                  | Set on      | Effect                                    |
| -------------------------- | ----------- | ----------------------------------------- |
| `data-slot="slider"`       | Root        | Set automatically.                        |
| `data-slot="slider-track"` | Track       | Set automatically.                        |
| `data-slot="slider-range"` | Fill        | Set automatically.                        |
| `data-slot="slider-thumb"` | Handle      | Set automatically.                        |
| `data-slot="slider-value"` | Value label | Set when `valueLabel` is passed.          |
| `data-dragging`            | Every part  | Present during a drag. Motion is skipped. |
| `data-orientation`         | Every part  | `horizontal` or `vertical`.               |
| `data-disabled`            | Every part  | Present when disabled.                    |

## Variants

Slider has no variants.

## Sizes

Slider has one size, from Untitled: a 24px control, an 8px track and a 24px handle. Untitled has no other.

## Anatomy

| Part         | Value                                                                              | Purpose                 |
| ------------ | ---------------------------------------------------------------------------------- | ----------------------- |
| Control      | `h-6`, `touch-none`                                                                | Hit area for the track. |
| Track        | `h-2`, `rounded-full`, `bg-input`                                                  | Full range.             |
| Fill         | `bg-primary`, `rounded-full`                                                       | Selected range.         |
| Handle       | `size-6`, `rounded-full`, `bg-card`, `ring-2 ring-primary ring-inset`, `shadow-md` | Drag target.            |
| Top label    | `rounded-lg bg-card px-2 py-1.5 text-xs font-medium shadow-lg ring-1 ring-border`  | Floating value.         |
| Bottom label | `text-base font-medium text-foreground`, 8px under the handle                      | Plain value.            |

## States

| State    | Treatment                                                                    |
| -------- | ---------------------------------------------------------------------------- |
| Idle     | `cursor-grab` on the handle.                                                 |
| Dragging | `cursor-grabbing`. Handle and fill follow the pointer with no animation.     |
| Jump     | A click on the track or a key press glides on a 400ms spring with no bounce. |
| Focus    | 2px `outline-ring` outline, offset 2px, from the keyboard only.              |
| Disabled | 50% opacity. Pointer events off on the handles.                              |

## Required tokens

Slider reads these CSS variables. The values are Gantry's theme.

```css
@theme inline {
    --color-primary: var(--primary);
    --color-card: var(--card);
    --color-input: var(--input);
    --color-border: var(--border);
    --color-ring: var(--ring);
    --color-foreground: var(--foreground);
}

:root {
    --foreground: #171717;
    --card: #fbfbfb;
    --border: #1717171f;
    --muted-foreground: #171717b0;
    --primary: var(--foreground);
    --input: color-mix(in srgb, var(--foreground) 18%, transparent);
    --ring: var(--muted-foreground);
}

.dark {
    --foreground: #ececec;
    --card: #1a1a1a;
    --border: #ececec24;
    --muted-foreground: #ecececa8;
}
```

## Differences from shadcn

| Topic       | shadcn                      | Gantry                                              |
| ----------- | --------------------------- | --------------------------------------------------- |
| Track       | 4px, `bg-muted`             | 8px, `bg-input`, from Untitled                      |
| Handle      | 12px, 1px border            | 24px, 2px inset ring and `shadow-md`, from Untitled |
| Alignment   | `thumbAlignment="edge"`     | Base UI's `center`, as Untitled does                |
| Default     | Two handles with no value   | One handle with no value                            |
| Focus       | 3px ring on hover and focus | 2px outline on keyboard focus only                  |
| Cursor      | Default                     | `grab` and `grabbing`                               |
| Value label | None                        | `valueLabel="top"` or `"bottom"`, from Untitled     |
| Animation   | Snaps                       | Motion spring on jumps, instant while dragging      |

## Rules

- Do give every slider an accessible name.
- Do pass `format` when the value has a unit.
- Do leave space above or below for `valueLabel`.
- Do not use a slider for a value that needs to be exact. Use an input.

## Source

`components/ui/slider.tsx`

```tsx
import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import { cn } from "cn";
import { type HTMLMotionProps, motion } from "motion/react";
import type { CSSProperties } from "react";
import { transitions } from "@/design/motion";

const positionKeys = ["insetInlineStart", "bottom", "width", "height"] as const;

// Base UI positions the thumb and fill with inline percentages. Moving those into
// Motion's `animate` lets a click or a key press glide, while a drag stays instant.
function splitPosition(style: CSSProperties | undefined) {
    const rest: CSSProperties = { ...style };
    const position: Record<string, string> = {};
    for (const key of positionKeys) {
        const value = rest[key];
        if (typeof value === "string" && value.endsWith("%")) {
            position[key] = value;
            delete rest[key];
        }
    }
    return { rest, position };
}

function Slider({
    className,
    defaultValue,
    value,
    min = 0,
    max = 100,
    format,
    locale,
    valueLabel,
    ...props
}: SliderPrimitive.Root.Props & { valueLabel?: "top" | "bottom" }) {
    const thumbCount = Array.isArray(value)
        ? value.length
        : Array.isArray(defaultValue)
          ? defaultValue.length
          : 1;
    const formatter = new Intl.NumberFormat(locale, format);

    return (
        <SliderPrimitive.Root
            className={cn("w-full data-vertical:h-full data-vertical:w-auto", className)}
            data-slot="slider"
            defaultValue={defaultValue}
            value={value}
            min={min}
            max={max}
            format={format}
            locale={locale}
            {...props}
        >
            <SliderPrimitive.Control className="relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-horizontal:h-6 data-vertical:h-full data-vertical:min-h-40 data-vertical:w-6 data-vertical:flex-col">
                <SliderPrimitive.Track
                    data-slot="slider-track"
                    className="relative grow rounded-full bg-input select-none data-horizontal:h-2 data-horizontal:w-full data-vertical:h-full data-vertical:w-2"
                >
                    <SliderPrimitive.Indicator
                        data-slot="slider-range"
                        className="rounded-full bg-primary select-none data-horizontal:h-full data-vertical:w-full"
                        render={(indicatorProps, state) => {
                            const { rest, position } = splitPosition(indicatorProps.style);
                            return (
                                <motion.div
                                    {...(indicatorProps as HTMLMotionProps<"div">)}
                                    style={rest}
                                    initial={false}
                                    animate={position}
                                    transition={
                                        state.dragging ? transitions.instant : transitions.glide
                                    }
                                />
                            );
                        }}
                    />
                </SliderPrimitive.Track>
                {Array.from({ length: thumbCount }, (_, index) => (
                    <SliderPrimitive.Thumb
                        data-slot="slider-thumb"
                        key={index}
                        index={index}
                        className="block size-6 shrink-0 cursor-grab rounded-full bg-card shadow-md ring-2 ring-primary select-none ring-inset active:cursor-grabbing has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring data-disabled:pointer-events-none"
                        render={(thumbProps, state) => {
                            const { rest, position } = splitPosition(thumbProps.style);
                            const thumbValue = state.values[index];
                            return (
                                <motion.div
                                    {...(thumbProps as HTMLMotionProps<"div">)}
                                    style={rest}
                                    initial={false}
                                    animate={position}
                                    transition={
                                        state.dragging ? transitions.instant : transitions.glide
                                    }
                                >
                                    {thumbProps.children}
                                    {valueLabel && thumbValue !== undefined && (
                                        <span
                                            data-slot="slider-value"
                                            aria-hidden="true"
                                            className={cn(
                                                "pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap tabular-nums",
                                                valueLabel === "top" &&
                                                    "-top-2 -translate-y-full rounded-lg bg-card px-2 py-1.5 text-xs font-medium text-foreground/80 shadow-lg ring-1 ring-border ring-inset",
                                                valueLabel === "bottom" &&
                                                    "top-2 translate-y-full text-base font-medium text-foreground",
                                            )}
                                        >
                                            {formatter.format(thumbValue)}
                                        </span>
                                    )}
                                </motion.div>
                            );
                        }}
                    />
                ))}
            </SliderPrimitive.Control>
        </SliderPrimitive.Root>
    );
}

export { Slider };
```

## Links

- Interactive page: `/components/slider`
- Base UI Slider: https://base-ui.com/react/components/slider
- shadcn Slider: https://ui.shadcn.com/docs/components/base/slider
