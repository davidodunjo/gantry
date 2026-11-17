---
title: Button Group
description: Joins related buttons into one control. A shadcn-compatible Button Group with the Untitled UI look.
base: base
component: true
---

# Button Group

Joins related buttons into one control. Gantry's Button Group keeps shadcn's three exports and applies Untitled UI's joined segments in a monochrome theme: shared 1px edges, outer corners only and a light shadow.

## Quick reference

```tsx
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

<ButtonGroup aria-label="Actions">
    <Button variant="outline">Archive</Button>
    <Button variant="outline">Edit</Button>
    <Button variant="outline">Delete</Button>
</ButtonGroup>;
```

- Renders a `<div role="group">`. Give it an `aria-label`.
- Use `outline` buttons, as Untitled does. Set `size` on each button.
- Any child with a `data-slot` joins the group: Button, Input, Select trigger.
- Pressing a segment does not shrink it, so the joined edges stay aligned.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/button-group
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/button-group.json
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

3. Add [Button](/components/button.md) if you have not.

4. Save the source in the [Source](#source) section as `components/ui/button-group.tsx`.

5. Update the import paths to match your project.

## Usage

### Icons

```tsx
import { Archive, Edit01, Trash01 } from "@untitledui/icons";

<ButtonGroup aria-label="Actions">
    <Button variant="outline">
        <Archive data-icon="inline-start" />
        Archive
    </Button>
    <Button variant="outline">
        <Edit01 data-icon="inline-start" />
        Edit
    </Button>
    <Button variant="outline">
        <Trash01 data-icon="inline-start" />
        Delete
    </Button>
</ButtonGroup>;
```

### Icon only

```tsx
<ButtonGroup aria-label="Actions">
    <Button variant="outline" size="icon" aria-label="Archive">
        <Archive />
    </Button>
    <Button variant="outline" size="icon" aria-label="Edit">
        <Edit01 />
    </Button>
</ButtonGroup>
```

### Vertical

```tsx
<ButtonGroup orientation="vertical" aria-label="Actions">
    <Button variant="outline">Archive</Button>
    <Button variant="outline">Edit</Button>
</ButtonGroup>
```

### With text and an input

```tsx
<ButtonGroup>
    <ButtonGroupText>https://</ButtonGroupText>
    <Input placeholder="example.com" />
</ButtonGroup>
```

### Nested groups

Groups inside a group sit 8px apart.

```tsx
<ButtonGroup>
    <ButtonGroup>
        <Button variant="outline">Undo</Button>
        <Button variant="outline">Redo</Button>
    </ButtonGroup>
    <ButtonGroup>
        <Button variant="outline">Share</Button>
    </ButtonGroup>
</ButtonGroup>
```

## API reference

### ButtonGroup

Accepts every native `<div>` attribute.

| Prop          | Type                         | Default        | Description                                |
| ------------- | ---------------------------- | -------------- | ------------------------------------------ |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Direction the segments join in.            |
| `className`   | `string`                     | none           | Merged last, so its classes win conflicts. |

### ButtonGroupText

Accepts every native `<div>` attribute and Base UI's `render` prop. A static segment for a prefix, unit or label.

### ButtonGroupSeparator

Accepts every prop of Base UI's `Separator`. `orientation` defaults to `"vertical"`. Use it between non-outline buttons, which have no edge of their own.

### Attributes

| Attribute                            | Set on    | Effect                      |
| ------------------------------------ | --------- | --------------------------- |
| `data-slot="button-group"`           | Group     | Set automatically.          |
| `data-slot="button-group-text"`      | Text      | Set automatically.          |
| `data-slot="button-group-separator"` | Separator | Set automatically.          |
| `data-orientation`                   | Group     | `horizontal` or `vertical`. |

## Variants

| Orientation  | Joins                                                              |
| ------------ | ------------------------------------------------------------------ |
| `horizontal` | Left to right. Inner corners square, each segment overlaps by 1px. |
| `vertical`   | Top to bottom. Segments stretch to the widest one.                 |

## Sizes

Button Group has no size of its own. Untitled's three sizes map to Button's sizes: `default` is 36px, `md` is 40px and `lg` is 44px. Icon-only buttons use `icon`, `icon-md` and `icon-lg`.

## Anatomy

| Part      | Value                                                      | Purpose                       |
| --------- | ---------------------------------------------------------- | ----------------------------- |
| Group     | `flex`, `rounded-lg`, `shadow-xs`, `isolate`               | Holds the segments.           |
| Join      | `-ms-px` or `-mt-px`, inner radius 0                       | Shares one 1px edge.          |
| Focus     | `relative z-10` on the focused segment                     | Keeps the outline on top.     |
| Text      | `bg-secondary`, `ring-1 ring-input`, `text-sm font-medium` | Static segment.               |
| Separator | 1px, `bg-input`                                            | Divides non-outline segments. |

## States

Button Group has no states of its own. Each button keeps its hover, focus and disabled states. The press scale is turned off inside a group.

## Required tokens

Button Group reads these CSS variables. The values are Gantry's theme.

```css
@theme inline {
    --color-secondary: var(--secondary);
    --color-input: var(--input);
    --color-foreground: var(--foreground);
}

:root {
    --foreground: #171717;
    --wash: #1717170d;
    --secondary: var(--wash);
    --input: color-mix(in srgb, var(--foreground) 18%, transparent);
}

.dark {
    --foreground: #ececec;
    --wash: #ececec12;
}
```

## Differences from shadcn

| Topic     | shadcn                       | Gantry                                   |
| --------- | ---------------------------- | ---------------------------------------- |
| Join      | Removes the next border      | Overlaps rings by 1px, from Untitled     |
| Shadow    | None                         | `shadow-xs` on the group, from Untitled  |
| Press     | Each button scales           | No scale inside a group                  |
| Text      | `bg-muted`, border, `px-2.5` | `bg-secondary`, inset ring, `px-3.5`     |
| Separator | shadcn `Separator` component | Base UI `Separator`, no extra dependency |
| Direction | Physical `left` and `right`  | Logical `start` and `end`, so RTL works  |

## Rules

- Do give the group an `aria-label`.
- Do use one button variant and one size across a group.
- Do not use a Button Group to show a selection. It has no pressed state.
- Do not wrap children in Fragments or extra elements. The join targets direct children.

## Source

`components/ui/button-group.tsx`

```tsx
import { mergeProps } from "@base-ui/react/merge-props";
import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps } from "react";

const buttonGroupVariants = cva(
    "isolate flex w-fit items-stretch rounded-lg shadow-xs *:focus-visible:relative *:focus-visible:z-10 *:active:scale-100! has-[>[data-slot=button-group]]:gap-2 has-[>[data-slot=button-group]]:shadow-none [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1",
    {
        variants: {
            orientation: {
                horizontal:
                    "*:data-slot:rounded-e-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-e-lg! [&>[data-slot]~[data-slot]]:-ms-px [&>[data-slot]~[data-slot]]:rounded-s-none",
                vertical:
                    "flex-col *:data-slot:rounded-b-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-b-lg! [&>[data-slot]~[data-slot]]:-mt-px [&>[data-slot]~[data-slot]]:rounded-t-none",
            },
        },
        defaultVariants: {
            orientation: "horizontal",
        },
    },
);

function ButtonGroup({
    className,
    orientation = "horizontal",
    ...props
}: ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>) {
    return (
        <div
            role="group"
            data-slot="button-group"
            data-orientation={orientation}
            className={cn(buttonGroupVariants({ orientation }), className)}
            {...props}
        />
    );
}

function ButtonGroupText({ className, render, ...props }: useRender.ComponentProps<"div">) {
    return useRender({
        defaultTagName: "div",
        props: mergeProps<"div">(
            {
                className: cn(
                    "flex items-center gap-2 rounded-lg bg-secondary px-3.5 text-sm font-medium text-foreground/80 ring-1 ring-input ring-inset [&_svg]:pointer-events-none [&_svg]:text-foreground/40 [&_svg:not([class*='size-'])]:size-5",
                    className,
                ),
            },
            props,
        ),
        render,
        state: {
            slot: "button-group-text",
        },
    });
}

function ButtonGroupSeparator({
    className,
    orientation = "vertical",
    ...props
}: SeparatorPrimitive.Props) {
    return (
        <SeparatorPrimitive
            data-slot="button-group-separator"
            orientation={orientation}
            className={cn(
                "relative z-10 shrink-0 self-stretch bg-input data-horizontal:h-px data-horizontal:w-auto data-vertical:h-auto data-vertical:w-px",
                className,
            )}
            {...props}
        />
    );
}

export { ButtonGroup, ButtonGroupSeparator, ButtonGroupText, buttonGroupVariants };
```

## Links

- Interactive page: `/components/button-group`
- shadcn Button Group: https://ui.shadcn.com/docs/components/base/button-group
