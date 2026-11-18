---
title: Checkbox
description: Turns one or more choices on or off. A shadcn-compatible Checkbox with the Untitled UI look.
base: base
component: true
---

# Checkbox

Turns one or more choices on or off. Gantry's Checkbox keeps shadcn's `Checkbox` export, built on Base UI, and adds sizes, an indeterminate icon and the Untitled UI style in a monochrome theme.

## Quick reference

```tsx
import { Checkbox, checkboxVariants } from "@/components/ui/checkbox";

<Checkbox defaultChecked aria-label="Accept" />;
```

- Default size: `default`, which is 16px square.
- Renders a `<span role="checkbox">` beside a hidden `<input>`.
- `onCheckedChange` receives a boolean. `onChange` is not supported.
- Icons come from `@untitledui/icons`. Do not use `lucide-react`.
- Every checkbox needs a visible label or an `aria-label`.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/checkbox
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/checkbox.json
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

3. Save the source in the [Source](#source) section as `components/ui/checkbox.tsx`.

4. Update the import paths to match your project.

## Usage

### Sizes

```tsx
<Checkbox aria-label="Default" />
<Checkbox size="md" aria-label="Medium" />
```

### With a label

`id` is applied to the hidden input, so a `<label>` can point to it.

```tsx
<div className="flex items-center gap-2">
    <Checkbox id="terms" />
    <label htmlFor="terms" className="text-sm font-medium">
        Accept the terms
    </label>
</div>
```

### Controlled

```tsx
const [accepted, setAccepted] = useState(false);

<Checkbox checked={accepted} onCheckedChange={setAccepted} aria-label="Accept" />;
```

### Indeterminate

Use this for a parent whose children are partly selected. While `indeterminate` is true, the box shows a minus and reports `aria-checked="mixed"`. Clear it from your own state when the selection changes.

```tsx
<Checkbox indeterminate aria-label="Select all" />
```

### Forms

A checked box submits `value`, or `on` when `value` is not set. An unchecked box submits nothing unless `uncheckedValue` is set.

```tsx
<Checkbox name="newsletter" value="weekly" uncheckedValue="none" aria-label="Newsletter" />
```

### Disabled

```tsx
<Checkbox disabled defaultChecked aria-label="Unavailable" />
```

## API reference

### Checkbox

Accepts every prop of Base UI's `Checkbox.Root`.

| Prop              | Type                                  | Default     | Description                                                     |
| ----------------- | ------------------------------------- | ----------- | --------------------------------------------------------------- |
| `size`            | `"default" \| "md"`                   | `"default"` | Box and icon size.                                              |
| `className`       | `string`                              | none        | Merged last, so its classes win conflicts.                      |
| `checked`         | `boolean`                             | none        | Controlled state.                                               |
| `defaultChecked`  | `boolean`                             | `false`     | Initial uncontrolled state.                                     |
| `onCheckedChange` | `(checked: boolean, details) => void` | none        | Called when the box is ticked or unticked.                      |
| `indeterminate`   | `boolean`                             | `false`     | Shows the mixed state.                                          |
| `disabled`        | `boolean`                             | `false`     | Dims the box and ignores interaction.                           |
| `readOnly`        | `boolean`                             | `false`     | Blocks changes but keeps the box focusable.                     |
| `required`        | `boolean`                             | `false`     | Must be ticked before the form submits.                         |
| `name`            | `string`                              | none        | Field name when the form submits.                               |
| `value`           | `string`                              | none        | Submitted when checked. Identifies the box in a Checkbox Group. |
| `uncheckedValue`  | `string`                              | none        | Submitted when unchecked.                                       |
| `parent`          | `boolean`                             | `false`     | Controls child checkboxes inside a Base UI Checkbox Group.      |
| `form`            | `string`                              | none        | Owning form, when rendered outside it.                          |
| `id`              | `string`                              | none        | Applied to the hidden input.                                    |
| `inputRef`        | `Ref<HTMLInputElement>`               | none        | Ref to the hidden input.                                        |
| `render`          | `ReactElement \| function`            | none        | Replaces the rendered root element.                             |
| `nativeButton`    | `boolean`                             | `false`     | Set to `true` when `render` produces a `<button>`.              |

### checkboxVariants

```ts
checkboxVariants(options?: {
    size?: "default" | "md";
    className?: string;
}): string;
```

Returns the class string for the box.

### Attributes

| Attribute                        | Set on    | Effect                                                       |
| -------------------------------- | --------- | ------------------------------------------------------------ |
| `data-slot="checkbox"`           | Root      | Set automatically. Use it to target checkboxes from parents. |
| `data-slot="checkbox-indicator"` | Indicator | Set automatically.                                           |
| `data-checked`                   | Root      | Present when ticked.                                         |
| `data-unchecked`                 | Root      | Present when unticked.                                       |
| `data-indeterminate`             | Root      | Present in the mixed state.                                  |
| `data-disabled`                  | Root      | Present when disabled.                                       |
| `data-readonly`                  | Root      | Present when read-only.                                      |
| `data-required`                  | Root      | Present when required.                                       |
| `aria-invalid`                   | Root      | Changes the ring to `ring-destructive/40`.                   |

## Sizes

| Size      | Box  | Radius | Icon |
| --------- | ---- | ------ | ---- |
| `default` | 16px | 4px    | 12px |
| `md`      | 20px | 6.4px  | 14px |

An invisible pseudo-element extends the hit area by 12px on each side and 8px above and below.

## Anatomy

| Part   | Value                             | Purpose                  |
| ------ | --------------------------------- | ------------------------ |
| Box    | `bg-card`, 1px inset `ring-input` | Unticked surface.        |
| Filled | `bg-primary`, `ring-primary`      | Ticked and mixed states. |
| Check  | `Check` icon, `stroke-[3.5]`      | Ticked.                  |
| Minus  | `Minus` icon, `stroke-[3.5]`      | Mixed.                   |

The icons use `text-primary-foreground`.

## States

| State         | Treatment                                       |
| ------------- | ----------------------------------------------- |
| Checked       | `bg-primary` with the check icon, 100ms linear. |
| Indeterminate | `bg-primary` with the minus icon.               |
| Focus         | 2px outline, 2px offset, `outline-ring`.        |
| Disabled      | 50% opacity, `bg-secondary` when unticked.      |
| Invalid       | 1px `ring-destructive/40`.                      |

## Required tokens

Checkbox reads these CSS variables. The values are Gantry's theme.

```css
@theme inline {
    --color-primary: var(--primary);
    --color-primary-foreground: var(--primary-foreground);
    --color-secondary: var(--secondary);
    --color-card: var(--card);
    --color-input: var(--input);
    --color-ring: var(--ring);
    --color-destructive: var(--destructive);
    --radius-md: calc(var(--radius) * 0.8);
}

:root {
    --radius: 0.5rem;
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

| Topic         | shadcn           | Gantry                        |
| ------------- | ---------------- | ----------------------------- |
| Sizes         | No `size` prop   | `default`, `md`               |
| Indeterminate | No separate icon | Minus icon                    |
| Icons         | `lucide-react`   | `@untitledui/icons`           |
| Focus         | Ring             | 2px outline with a 2px offset |

## Rules

- Do give every checkbox a visible label or an `aria-label`.
- Do use `Switch` when the change applies straight away.
- Do use `indeterminate` only for a parent with partly selected children.
- Do not use `onChange`. Use `onCheckedChange`.
- Do not pass `size="sm"` or `size="lg"`. They do not exist.
- Do not import icons from `lucide-react`.

## Source

`components/ui/checkbox.tsx`

```tsx
import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { Check, Minus } from "@untitledui/icons";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const checkboxVariants = cva(
    "group/checkbox peer relative grid shrink-0 cursor-pointer place-content-center bg-card text-primary-foreground ring-1 ring-input transition-[background-color,box-shadow] duration-feedback ease-feedback ring-inset after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-invalid:ring-destructive/40 data-indeterminate:bg-primary data-indeterminate:ring-primary data-checked:bg-primary data-checked:ring-primary data-disabled:cursor-not-allowed data-disabled:bg-secondary data-disabled:opacity-50 data-disabled:data-indeterminate:bg-primary data-disabled:data-checked:bg-primary",
    {
        variants: {
            size: {
                default: "size-4 rounded-[4px] [&_svg]:size-3",
                md: "size-5 rounded-md [&_svg]:size-3.5",
            },
        },
        defaultVariants: {
            size: "default",
        },
    },
);

function Checkbox({
    className,
    size = "default",
    ...props
}: CheckboxPrimitive.Root.Props & VariantProps<typeof checkboxVariants>) {
    return (
        <CheckboxPrimitive.Root
            data-slot="checkbox"
            className={cn(checkboxVariants({ size, className }))}
            {...props}
        >
            <CheckboxPrimitive.Indicator
                data-slot="checkbox-indicator"
                className="grid place-content-center"
            >
                <Check className="stroke-[3.5] group-data-indeterminate/checkbox:hidden" />
                <Minus className="hidden stroke-[3.5] group-data-indeterminate/checkbox:block" />
            </CheckboxPrimitive.Indicator>
        </CheckboxPrimitive.Root>
    );
}

export { Checkbox, checkboxVariants };
```

## Links

- Interactive page: `/components/checkbox`
- Base UI Checkbox: https://base-ui.com/react/components/checkbox
- shadcn Checkbox: https://ui.shadcn.com/docs/components/base/checkbox
