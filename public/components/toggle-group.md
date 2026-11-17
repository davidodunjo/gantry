---
title: Toggle Group
description: Picks one or more options from a set. A shadcn-compatible Toggle Group with the Untitled UI look.
base: base
component: true
---

# Toggle Group

Picks one or more options from a set. Gantry's Toggle Group keeps shadcn's two exports, built on Base UI, and applies Untitled UI's button group: joined outline segments with a shaded selected segment, in a monochrome theme. In single mode the shade slides to the new segment on a Motion spring.

## Quick reference

```tsx
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

<ToggleGroup defaultValue={["weekly"]} aria-label="Period">
    <ToggleGroupItem value="daily">Daily</ToggleGroupItem>
    <ToggleGroupItem value="weekly">Weekly</ToggleGroupItem>
    <ToggleGroupItem value="monthly">Monthly</ToggleGroupItem>
</ToggleGroup>;
```

- `value` and `defaultValue` are arrays, even in single mode.
- `multiple` lets several items stay pressed.
- `variant` and `size` go on the group and apply to every item.
- `spacing={0}` joins the segments. Any other value separates them.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/toggle-group
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/toggle-group.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add @base-ui/react class-variance-authority cn motion
```

2. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Add [Toggle](/components/toggle.md) if you have not. Toggle Group imports `toggleVariants` from it.

4. Save the source in the [Source](#source) section as `components/ui/toggle-group.tsx`.

5. Update the import paths to match your project.

## Usage

### Multiple, icon only

```tsx
import { Bold01, Italic01, Underline01 } from "@untitledui/icons";

<ToggleGroup multiple defaultValue={["bold"]} size="icon" aria-label="Text style">
    <ToggleGroupItem value="bold" aria-label="Bold">
        <Bold01 />
    </ToggleGroupItem>
    <ToggleGroupItem value="italic" aria-label="Italic">
        <Italic01 />
    </ToggleGroupItem>
    <ToggleGroupItem value="underline" aria-label="Underline">
        <Underline01 />
    </ToggleGroupItem>
</ToggleGroup>;
```

### Ghost

```tsx
<ToggleGroup variant="default" defaultValue={["weekly"]} aria-label="Period">
    ...
</ToggleGroup>
```

### Separate items

```tsx
<ToggleGroup spacing={2} defaultValue={["weekly"]} aria-label="Period">
    ...
</ToggleGroup>
```

### Icon and text

```tsx
<ToggleGroupItem value="grid">
    <Grid01 data-icon="inline-start" />
    Grid
</ToggleGroupItem>
```

## API reference

### ToggleGroup

Accepts every prop of Base UI's `ToggleGroup`.

| Prop            | Type                                                            | Default        | Description                                |
| --------------- | --------------------------------------------------------------- | -------------- | ------------------------------------------ |
| `value`         | `readonly any[]`                                                | none           | Controlled pressed values.                 |
| `defaultValue`  | `readonly any[]`                                                | none           | Initial pressed values.                    |
| `onValueChange` | `(value, details) => void`                                      | none           | Called when the pressed values change.     |
| `multiple`      | `boolean`                                                       | `false`        | Lets several items stay pressed.           |
| `variant`       | `"outline" \| "default"`                                        | `"outline"`    | Joined outline segments, or ghost buttons. |
| `size`          | `"default" \| "md" \| "lg" \| "icon" \| "icon-md" \| "icon-lg"` | `"default"`    | Item height and padding.                   |
| `spacing`       | `number`                                                        | `0`            | Gap in spacing units. `0` joins the items. |
| `orientation`   | `"horizontal" \| "vertical"`                                    | `"horizontal"` | Direction of the group and arrow keys.     |
| `loopFocus`     | `boolean`                                                       | `true`         | Wraps arrow-key focus at the ends.         |
| `disabled`      | `boolean`                                                       | `false`        | Disables every item.                       |

### ToggleGroupItem

Accepts every prop of Base UI's `Toggle`. `value` identifies the item. `disabled` disables it alone.

### Attributes

| Attribute                                   | Set on      | Effect                           |
| ------------------------------------------- | ----------- | -------------------------------- |
| `data-slot="toggle-group"`                  | Group       | Set automatically.               |
| `data-slot="toggle-group-item"`             | Item        | Set automatically.               |
| `data-slot="toggle-group-selection"`        | Shade       | The sliding selected background. |
| `data-pressed`                              | Item        | Present when pressed.            |
| `data-variant`, `data-size`, `data-spacing` | Group, item | Drive the styles.                |
| `data-orientation`                          | Group       | `horizontal` or `vertical`.      |

## Variants

| Variant   | Look                                                                                                            |
| --------- | --------------------------------------------------------------------------------------------------------------- |
| `outline` | `bg-card` segments with an inset ring and `shadow-xs`. Pressed segments are shaded 6%. Untitled's Button Group. |
| `default` | Ghost buttons. Pressed items get `bg-accent`.                                                                   |

## Sizes

| Size      | Height      | Text | Padding |
| --------- | ----------- | ---- | ------- |
| `default` | 36px        | 14px | 14px    |
| `md`      | 40px        | 14px | 16px    |
| `lg`      | 44px        | 16px | 18px    |
| `icon`    | 36px square |      |         |
| `icon-md` | 40px square |      |         |
| `icon-lg` | 44px square |      |         |

## Anatomy

| Part  | Value                                                                       | Purpose                  |
| ----- | --------------------------------------------------------------------------- | ------------------------ |
| Group | `isolate flex`, `rounded-lg`, `bg-card`, `shadow-xs` when joined            | Holds the segments.      |
| Item  | `font-medium text-foreground/80`, `ring-1 ring-input`, `-ms-px` when joined | One option.              |
| Shade | `absolute inset-0 -z-10`, foreground at 6% over card                        | Marks a pressed segment. |
| Icon  | 20px, `text-foreground/40`, `/55` on hover and when pressed                 | Glyph.                   |

## States

| State    | Treatment                                                                                                |
| -------- | -------------------------------------------------------------------------------------------------------- |
| Hover    | Foreground at 4% behind the segment.                                                                     |
| Pressed  | Shade at 6%, text to `text-foreground`. Single mode slides it on a 350ms spring. Multiple mode fades it. |
| Focus    | 2px `outline-ring` outline, offset 2px, raised above neighbours.                                         |
| Disabled | 50% opacity.                                                                                             |

## Required tokens

Toggle Group reads these CSS variables. The values are Gantry's theme.

```css
@theme inline {
    --color-card: var(--card);
    --color-accent: var(--accent);
    --color-input: var(--input);
    --color-ring: var(--ring);
    --color-foreground: var(--foreground);
    --shadow-skeuomorphic: inset 0 -2px 0 rgb(0 0 0 / 0.05), 0 1px 2px rgb(0 0 0 / 0.05);
}

:root {
    --foreground: #171717;
    --card: #fbfbfb;
    --muted-foreground: #171717b0;
    --wash: #1717170d;
    --accent: var(--wash);
    --input: color-mix(in srgb, var(--foreground) 18%, transparent);
    --ring: var(--muted-foreground);
}

.dark {
    --foreground: #ececec;
    --card: #1a1a1a;
    --muted-foreground: #ecececa8;
    --wash: #ececec12;
}
```

## Differences from shadcn

| Topic   | shadcn                         | Gantry                                                       |
| ------- | ------------------------------ | ------------------------------------------------------------ |
| Default | Ghost, `spacing={2}`           | Joined outline segments, `spacing={0}`, from Untitled        |
| Pressed | `bg-muted`, snaps              | Shade slides on a Motion spring                              |
| Sizes   | `sm`, `default`, `lg`, 28–36px | `default`, `md`, `lg` and icon sizes, 36–44px, from Untitled |
| Text    | `text-sm`, inherits color      | `text-foreground/80`, muted icons, from Untitled             |
| Focus   | 3px ring                       | 2px outline, offset 2px                                      |

## Rules

- Do give the group an `aria-label`.
- Do give icon-only items an `aria-label`.
- Do use Tabs, not a Toggle Group, to switch views of content.
- Do not mix variants or sizes in one group.

## Source

`components/ui/toggle-group.tsx`

```tsx
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import type { VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { type CSSProperties, createContext, useContext, useId } from "react";
import { toggleVariants } from "@/components/ui/toggle";

const selectionTransition = { type: "spring", bounce: 0.15, duration: 0.35 } as const;

type ToggleGroupContextValue = VariantProps<typeof toggleVariants> & {
    spacing: number;
    multiple: boolean;
};

const ToggleGroupContext = createContext<ToggleGroupContextValue>({
    variant: "outline",
    size: "default",
    spacing: 0,
    multiple: false,
});

function ToggleGroup({
    className,
    variant = "outline",
    size = "default",
    spacing = 0,
    orientation = "horizontal",
    multiple = false,
    children,
    ...props
}: ToggleGroupPrimitive.Props &
    VariantProps<typeof toggleVariants> & {
        spacing?: number;
    }) {
    const layoutId = useId();

    return (
        <ToggleGroupPrimitive
            data-slot="toggle-group"
            data-variant={variant}
            data-size={size}
            data-spacing={spacing}
            data-orientation={orientation}
            orientation={orientation}
            multiple={multiple}
            style={{ "--gap": spacing } as CSSProperties}
            className={cn(
                "group/toggle-group isolate flex w-fit items-center gap-[--spacing(var(--gap))] data-[spacing=0]:rounded-lg data-[spacing=0]:data-[variant=outline]:bg-card data-[spacing=0]:data-[variant=outline]:shadow-xs data-vertical:flex-col data-vertical:items-stretch",
                className,
            )}
            {...props}
        >
            <ToggleGroupContext value={{ variant, size, spacing, multiple }}>
                <LayoutGroup id={layoutId}>{children}</LayoutGroup>
            </ToggleGroupContext>
        </ToggleGroupPrimitive>
    );
}

function ToggleGroupItem({
    className,
    children,
    variant,
    size,
    ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
    const context = useContext(ToggleGroupContext);
    const itemVariant = context.variant ?? variant;
    const itemSize = context.size ?? size;

    return (
        <TogglePrimitive
            data-slot="toggle-group-item"
            data-variant={itemVariant}
            data-size={itemSize}
            data-spacing={context.spacing}
            className={cn(
                toggleVariants({ variant: itemVariant, size: itemSize }),
                "group-data-[spacing=0]/toggle-group:bg-transparent! group-data-[spacing=0]/toggle-group:hover:not-data-pressed:bg-[color-mix(in_srgb,var(--foreground)_4%,transparent)]!",
                "group-data-horizontal/toggle-group:data-[spacing=0]:not-first:-ms-px group-data-horizontal/toggle-group:data-[spacing=0]:not-first:rounded-s-none group-data-horizontal/toggle-group:data-[spacing=0]:not-last:rounded-e-none",
                "group-data-vertical/toggle-group:data-[spacing=0]:not-first:-mt-px group-data-vertical/toggle-group:data-[spacing=0]:not-first:rounded-t-none group-data-vertical/toggle-group:data-[spacing=0]:not-last:rounded-b-none",
                className,
            )}
            render={(toggleProps, state) => (
                <button type="button" {...toggleProps}>
                    <AnimatePresence initial={false}>
                        {state.pressed && context.spacing === 0 && (
                            <motion.span
                                key="selection"
                                aria-hidden="true"
                                data-slot="toggle-group-selection"
                                layoutId={context.multiple ? undefined : "selection"}
                                initial={context.multiple ? { opacity: 0 } : false}
                                animate={{ opacity: 1 }}
                                exit={context.multiple ? { opacity: 0 } : undefined}
                                transition={selectionTransition}
                                className="absolute inset-0 -z-10 rounded-[inherit] bg-[color-mix(in_srgb,var(--card),var(--foreground)_6%)] group-data-[variant=default]/toggle-group:bg-accent"
                            />
                        )}
                    </AnimatePresence>
                    {toggleProps.children}
                </button>
            )}
            {...props}
        >
            {children}
        </TogglePrimitive>
    );
}

export { ToggleGroup, ToggleGroupItem };
```

## Links

- Interactive page: `/components/toggle-group`
- Base UI Toggle Group: https://base-ui.com/react/components/toggle-group
- shadcn Toggle Group: https://ui.shadcn.com/docs/components/base/toggle-group
