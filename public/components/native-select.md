---
title: Native Select
description: Picks one option with the browser's own menu. A shadcn-compatible Native Select with the Untitled UI look.
base: base
component: true
---

# Native Select

Picks one option with the browser's own menu. Gantry's Native Select keeps shadcn's three parts on a real `<select>` and takes Untitled UI's field style, sizes and chevron.

## Quick reference

```tsx
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

<NativeSelect aria-label="Role" defaultValue="member">
    <NativeSelectOption value="admin">Admin</NativeSelectOption>
    <NativeSelectOption value="member">Member</NativeSelectOption>
</NativeSelect>;
```

- Default size: `default`, which is 36px tall.
- `className` goes on the wrapper, so set widths there. Other props go on the `<select>`.
- Use it on phones and in dense forms. Use `Select` when options need custom content.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/native-select
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/native-select.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add class-variance-authority cn @untitledui/icons
```

2. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Save the source in the [Source](#source) section as `components/ui/native-select.tsx`.

4. Update the import paths to match your project.

## Usage

### Sizes

```tsx
<NativeSelect>...</NativeSelect>
<NativeSelect size="md">...</NativeSelect>
<NativeSelect size="lg">...</NativeSelect>
```

### Groups

```tsx
<NativeSelect>
    <NativeSelectOptGroup label="Europe">
        <NativeSelectOption>London</NativeSelectOption>
    </NativeSelectOptGroup>
</NativeSelect>
```

### Full width

```tsx
<NativeSelect className="w-full">...</NativeSelect>
```

### Invalid and disabled

```tsx
<NativeSelect aria-invalid>...</NativeSelect>
<NativeSelect disabled>...</NativeSelect>
```

## API reference

### NativeSelect

Accepts every native `<select>` attribute except the numeric `size`.

| Prop        | Type                        | Default     | Description                    |
| ----------- | --------------------------- | ----------- | ------------------------------ |
| `size`      | `"default" \| "md" \| "lg"` | `"default"` | Height, padding and text size. |
| `className` | `string`                    | none        | Classes for the wrapper.       |

### NativeSelectOption, NativeSelectOptGroup

Accept every native `<option>` and `<optgroup>` attribute.

### Attributes

| Attribute                           | Set on  | Effect                         |
| ----------------------------------- | ------- | ------------------------------ |
| `data-slot="native-select-wrapper"` | Wrapper | Set automatically.             |
| `data-slot="native-select"`         | Select  | Set automatically.             |
| `data-slot="native-select-icon"`    | Icon    | Set automatically.             |
| `data-size`                         | Both    | Set automatically from `size`. |

## Variants

Native Select has no variants.

## Sizes

| Size      | Height | Text | Icon |
| --------- | ------ | ---- | ---- |
| `default` | 36px   | 14px | 16px |
| `md`      | 40px   | 16px | 16px |
| `lg`      | 44px   | 16px | 20px |

## Anatomy

```text
NativeSelect (wrapper)
├── select
│   ├── NativeSelectOptGroup (optional)
│   └── NativeSelectOption
└── Chevron
```

## States

| State    | Treatment                             |
| -------- | ------------------------------------- |
| Focus    | 2px `ring-ring`.                      |
| Invalid  | `ring-destructive/40`.                |
| Disabled | `bg-secondary`, muted text, no hover. |

The open menu is drawn by the browser or the phone, so it does not take these styles.

## Required tokens

```css
@theme inline {
    --color-card: var(--card);
    --color-foreground: var(--foreground);
    --color-input: var(--input);
    --color-ring: var(--ring);
    --color-secondary: var(--secondary);
    --color-muted-foreground: var(--muted-foreground);
    --color-destructive: var(--destructive);
}

:root {
    color-scheme: light;
    --card: #fbfbfb;
    --foreground: #171717;
}

.dark {
    color-scheme: dark;
    --card: #1a1a1a;
    --foreground: #ececec;
}
```

## Differences from shadcn

| Topic    | shadcn          | Gantry                          |
| -------- | --------------- | ------------------------------- |
| Sizes    | `sm`, `default` | `default`, `md`, `lg`           |
| Surface  | Bordered        | Inset ring and `shadow-xs`      |
| Weight   | Normal          | `font-medium`, as Select has    |
| Disabled | 50% opacity     | `bg-secondary` with muted text  |
| Icons    | `lucide-react`  | `@untitledui/icons` ChevronDown |

## Rules

- Do give it a visible label or an `aria-label`.
- Do set `color-scheme` per theme, or the open menu stays light in dark mode.
- Do not pass `size="sm"`. It does not exist.
- Do not style the options beyond colour. Browsers ignore the rest.
- Do not import icons from `lucide-react`.

## Source

`components/ui/native-select.tsx`

```tsx
import { ChevronDown } from "@untitledui/icons";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps } from "react";

const nativeSelectVariants = cva(
    "w-full min-w-0 cursor-pointer appearance-none rounded-lg bg-card font-medium text-foreground shadow-xs ring-1 ring-input transition-shadow duration-feedback ease-feedback outline-none select-none ring-inset focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:bg-secondary disabled:text-muted-foreground aria-invalid:ring-destructive/40 aria-invalid:focus-visible:ring-destructive",
    {
        variants: {
            size: {
                default: "h-9 ps-3 pe-8 text-sm",
                md: "h-10 ps-3 pe-9 text-base",
                lg: "h-11 ps-3.5 pe-10 text-base",
            },
        },
        defaultVariants: {
            size: "default",
        },
    },
);

function NativeSelect({
    className,
    size = "default",
    ...props
}: Omit<ComponentProps<"select">, "size"> & VariantProps<typeof nativeSelectVariants>) {
    return (
        <div
            data-slot="native-select-wrapper"
            data-size={size}
            className={cn("group/native-select relative w-fit", className)}
        >
            <select
                data-slot="native-select"
                data-size={size}
                className={nativeSelectVariants({ size })}
                {...props}
            />
            <ChevronDown
                data-slot="native-select-icon"
                aria-hidden="true"
                className="pointer-events-none absolute end-2.5 top-1/2 size-4 -translate-y-1/2 stroke-[2.25px] text-foreground/40 select-none group-data-[size=lg]/native-select:end-3.5 group-data-[size=lg]/native-select:size-5 group-data-[size=lg]/native-select:stroke-2 group-data-[size=md]/native-select:end-3"
            />
        </div>
    );
}

function NativeSelectOption({ className, ...props }: ComponentProps<"option">) {
    return (
        <option
            data-slot="native-select-option"
            className={cn("bg-[Canvas] text-[CanvasText]", className)}
            {...props}
        />
    );
}

function NativeSelectOptGroup({ className, ...props }: ComponentProps<"optgroup">) {
    return (
        <optgroup
            data-slot="native-select-optgroup"
            className={cn("bg-[Canvas] text-[CanvasText]", className)}
            {...props}
        />
    );
}

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption, nativeSelectVariants };
```

## Links

- Interactive page: `/components/native-select`
- Untitled UI selects: https://www.untitledui.com/react/components/selects
- shadcn Native Select: https://ui.shadcn.com/docs/components/base/native-select
