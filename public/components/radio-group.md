---
title: Radio Group
description: Picks one option from a set. A shadcn-compatible Radio Group with the Untitled UI look.
base: base
component: true
---

# Radio Group

Picks one option from a set. Gantry's Radio Group keeps shadcn's `RadioGroup` and `RadioGroupItem` exports, built on Base UI, and adds a `size` prop and the Untitled UI style in a monochrome theme.

## Quick reference

```tsx
import { RadioGroup, RadioGroupItem, radioGroupItemVariants } from "@/components/ui/radio-group";

<RadioGroup defaultValue="email">
    <RadioGroupItem value="email" aria-label="Email" />
    <RadioGroupItem value="sms" aria-label="SMS" />
</RadioGroup>;
```

- Default size: `default`, which is 16px square.
- `RadioGroup` renders a `<div role="radiogroup">`. Each item renders a `<span role="radio">` beside a hidden `<input>`.
- `onValueChange` receives the selected value. `onChange` is not supported.
- Set `size` on each `RadioGroupItem`, not on the group.
- Every item needs a visible label or an `aria-label`.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/radio-group
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/radio-group.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add @base-ui/react class-variance-authority cn
```

2. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Save the source in the [Source](#source) section as `components/ui/radio-group.tsx`.

4. Update the import paths to match your project.

## Usage

### With labels

`id` goes on the hidden input, so a `Label` can point to it. A `Label` after the item dims with it.

```tsx
<RadioGroup defaultValue="email">
    <div className="flex items-center gap-2">
        <RadioGroupItem value="email" id="email" />
        <Label htmlFor="email">Email</Label>
    </div>
    <div className="flex items-center gap-2">
        <RadioGroupItem value="sms" id="sms" />
        <Label htmlFor="sms">SMS</Label>
    </div>
</RadioGroup>
```

### Medium

Untitled pairs the 20px item with a 12px gap and 16px text.

```tsx
<div className="flex items-center gap-3">
    <RadioGroupItem value="email" id="email" size="md" />
    <Label htmlFor="email" className="text-base">
        Email
    </Label>
</div>
```

### Controlled

```tsx
const [channel, setChannel] = useState("email");

<RadioGroup value={channel} onValueChange={setChannel}>
    <RadioGroupItem value="email" aria-label="Email" />
    <RadioGroupItem value="sms" aria-label="SMS" />
</RadioGroup>;
```

### Disabled

Set `disabled` on the group, or on one item.

```tsx
<RadioGroup disabled defaultValue="email">
    <RadioGroupItem value="email" aria-label="Email" />
</RadioGroup>
```

## API reference

### RadioGroup

Accepts every prop of Base UI's `RadioGroup`.

| Prop            | Type                              | Default | Description                                |
| --------------- | --------------------------------- | ------- | ------------------------------------------ |
| `className`     | `string`                          | none    | Merged last, so its classes win conflicts. |
| `value`         | `Value`                           | none    | Controlled selection.                      |
| `defaultValue`  | `Value`                           | none    | Initial uncontrolled selection.            |
| `onValueChange` | `(value: Value, details) => void` | none    | Called when the selection changes.         |
| `disabled`      | `boolean`                         | `false` | Disables every item.                       |
| `readOnly`      | `boolean`                         | `false` | Blocks changes but keeps items focusable.  |
| `required`      | `boolean`                         | `false` | Must have a value before the form submits. |
| `name`          | `string`                          | none    | Field name when the form submits.          |
| `form`          | `string`                          | none    | Owning form, when rendered outside it.     |
| `inputRef`      | `Ref<HTMLInputElement>`           | none    | Ref to the hidden input.                   |

### RadioGroupItem

Accepts every prop of Base UI's `Radio.Root`.

| Prop           | Type                       | Default     | Description                                        |
| -------------- | -------------------------- | ----------- | -------------------------------------------------- |
| `value`        | `Value`                    | required    | Identifies the item in the group.                  |
| `size`         | `"default" \| "md"`        | `"default"` | Circle and dot size.                               |
| `className`    | `string`                   | none        | Merged last, so its classes win conflicts.         |
| `disabled`     | `boolean`                  | `false`     | Dims the item and ignores interaction.             |
| `readOnly`     | `boolean`                  | `false`     | Blocks selection but keeps the item focusable.     |
| `required`     | `boolean`                  | `false`     | Must be selected before the form submits.          |
| `id`           | `string`                   | none        | Applied to the hidden input.                       |
| `inputRef`     | `Ref<HTMLInputElement>`    | none        | Ref to the hidden input.                           |
| `render`       | `ReactElement \| function` | none        | Replaces the rendered root element.                |
| `nativeButton` | `boolean`                  | `false`     | Set to `true` when `render` produces a `<button>`. |

### radioGroupItemVariants

```ts
radioGroupItemVariants(options?: {
    size?: "default" | "md";
    className?: string;
}): string;
```

Returns the class string for the item.

### Attributes

| Attribute                           | Set on    | Effect                                     |
| ----------------------------------- | --------- | ------------------------------------------ |
| `data-slot="radio-group"`           | Group     | Set automatically.                         |
| `data-slot="radio-group-item"`      | Item      | Set automatically.                         |
| `data-slot="radio-group-indicator"` | Indicator | Set automatically.                         |
| `data-size`                         | Item      | Set automatically from `size`.             |
| `data-checked`                      | Item      | Present when selected.                     |
| `data-unchecked`                    | Item      | Present when not selected.                 |
| `data-disabled`                     | Item      | Present when disabled.                     |
| `data-readonly`                     | Item      | Present when read-only.                    |
| `data-required`                     | Item      | Present when required.                     |
| `aria-invalid`                      | Item      | Changes the ring to `ring-destructive/40`. |

## Variants

Radio Group has no variants.

## Sizes

| Size      | Circle | Dot |
| --------- | ------ | --- |
| `default` | 16px   | 6px |
| `md`      | 20px   | 8px |

An invisible pseudo-element extends the hit area by 12px on each side and 8px above and below. The group spaces rows 16px apart.

## Anatomy

| Part   | Value                             | Purpose              |
| ------ | --------------------------------- | -------------------- |
| Circle | `bg-card`, 1px inset `ring-input` | Unselected surface.  |
| Filled | `bg-primary`, `ring-primary`      | Selected surface.    |
| Dot    | `bg-primary-foreground`           | Marks the selection. |

## States

| State    | Treatment                                                         |
| -------- | ----------------------------------------------------------------- |
| Selected | `bg-primary`. The dot fades in and scales from 75%, 100ms linear. |
| Focus    | 2px outline, 2px offset, `outline-ring`.                          |
| Disabled | 50% opacity, `bg-secondary` when not selected.                    |
| Invalid  | 1px `ring-destructive/40`.                                        |

## Required tokens

Radio Group reads these CSS variables. The values are Gantry's theme.

```css
@theme inline {
    --color-primary: var(--primary);
    --color-primary-foreground: var(--primary-foreground);
    --color-secondary: var(--secondary);
    --color-card: var(--card);
    --color-input: var(--input);
    --color-ring: var(--ring);
    --color-destructive: var(--destructive);
}

:root {
    --background: #f5f5f5;
    --foreground: #171717;
    --card: #fbfbfb;
    --wash: #1717170d;
    --muted-foreground: #171717b0;
    --destructive: oklch(0.577 0.245 27.325);
    --primary: var(--foreground);
    --primary-foreground: var(--background);
    --secondary: var(--wash);
    --input: color-mix(in srgb, var(--foreground) 18%, transparent);
    --ring: var(--muted-foreground);
}

.dark {
    --background: #111111;
    --foreground: #ececec;
    --card: #1a1a1a;
    --wash: #ececec12;
    --muted-foreground: #ecececa8;
    --destructive: oklch(0.704 0.191 22.216);
}
```

## Differences from shadcn

| Topic   | shadcn         | Gantry                              |
| ------- | -------------- | ----------------------------------- |
| Sizes   | No `size` prop | `default`, `md` on `RadioGroupItem` |
| Exports | Two components | Adds `radioGroupItemVariants`       |
| Edge    | Border         | 1px inset ring                      |
| Focus   | 3px ring       | 2px outline with a 2px offset       |
| Dot     | 8px            | 6px at `default`, 8px at `md`       |
| Row gap | `gap-2`        | `gap-4`, from Untitled              |

## Rules

- Do give every item a visible label or an `aria-label`.
- Do use `Checkbox` when more than one option can be on.
- Do not use `onChange`. Use `onValueChange`.
- Do not pass `size` to `RadioGroup` or `size="sm"` to an item. Neither exists.

## Source

`components/ui/radio-group.tsx`

```tsx
import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const radioGroupItemVariants = cva(
    "group/radio-group-item peer relative grid shrink-0 cursor-pointer place-content-center rounded-full bg-card ring-1 ring-input transition-[background-color,box-shadow] duration-feedback ease-feedback ring-inset after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-invalid:ring-destructive/40 data-checked:bg-primary data-checked:ring-primary data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:data-unchecked:bg-secondary",
    {
        variants: {
            size: {
                default: "size-4",
                md: "size-5",
            },
        },
        defaultVariants: {
            size: "default",
        },
    },
);

function RadioGroup({ className, ...props }: RadioGroupPrimitive.Props) {
    return (
        <RadioGroupPrimitive
            data-slot="radio-group"
            className={cn("grid w-full gap-4", className)}
            {...props}
        />
    );
}

function RadioGroupItem({
    className,
    size = "default",
    ...props
}: RadioPrimitive.Root.Props & VariantProps<typeof radioGroupItemVariants>) {
    return (
        <RadioPrimitive.Root
            data-slot="radio-group-item"
            data-size={size}
            className={cn(radioGroupItemVariants({ size, className }))}
            {...props}
        >
            <RadioPrimitive.Indicator
                data-slot="radio-group-indicator"
                className="grid place-content-center"
                keepMounted
            >
                <span className="size-1.5 scale-75 rounded-full bg-primary-foreground opacity-0 transition-[opacity,scale] duration-feedback ease-feedback group-data-[size=md]/radio-group-item:size-2 group-data-checked/radio-group-item:scale-100 group-data-checked/radio-group-item:opacity-100" />
            </RadioPrimitive.Indicator>
        </RadioPrimitive.Root>
    );
}

export { RadioGroup, RadioGroupItem, radioGroupItemVariants };
```

## Links

- Interactive page: `/components/radio-group`
- Base UI Radio: https://base-ui.com/react/components/radio-group
- shadcn Radio Group: https://ui.shadcn.com/docs/components/base/radio-group
