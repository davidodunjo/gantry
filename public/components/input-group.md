---
title: Input Group
description: Joins icons, text and buttons to a field. A shadcn-compatible Input Group with the Untitled UI look.
base: base
component: true
---

# Input Group

Joins icons, text and buttons to a field. Gantry's Input Group keeps shadcn's six parts, moves the field's ring onto the group, and adds Untitled UI's three sizes.

## Quick reference

```tsx
import { Mail01 } from "@untitledui/icons";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";

<InputGroup>
    <InputGroupInput placeholder="you@example.com" aria-label="Email" />
    <InputGroupAddon>
        <Mail01 />
    </InputGroupAddon>
</InputGroup>;
```

- Put the control first in the markup. `align` moves each addon visually, and the tab order stays sensible.
- Default size: `default`, which is 36px tall.
- `aria-invalid` and `disabled` go on the control, and the group restyles itself.
- Clicking an addon focuses the control, unless the click lands on a button.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/input-group
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/input-group.json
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

2. Add Gantry's `button`, `input` and `textarea` components.

3. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

4. Save the source in the [Source](#source) section as `components/ui/input-group.tsx`.

5. Update the import paths to match your project.

## Usage

### Text prefix

```tsx
<InputGroup>
    <InputGroupInput placeholder="example.com" aria-label="Website" />
    <InputGroupAddon>
        <InputGroupText>https://</InputGroupText>
    </InputGroupAddon>
</InputGroup>
```

### Trailing button

```tsx
<InputGroup>
    <InputGroupInput aria-label="Link" />
    <InputGroupAddon align="inline-end">
        <InputGroupButton size="icon-xs" aria-label="Copy">
            <Copy01 />
        </InputGroupButton>
    </InputGroupAddon>
</InputGroup>
```

### Textarea with a toolbar

```tsx
<InputGroup>
    <InputGroupTextarea placeholder="Add a comment" aria-label="Comment" />
    <InputGroupAddon align="block-end">
        <InputGroupButton className="ms-auto">Send</InputGroupButton>
    </InputGroupAddon>
</InputGroup>
```

### Sizes

```tsx
<InputGroup size="md">...</InputGroup>
<InputGroup size="lg">...</InputGroup>
```

## API reference

### InputGroup

Accepts every native `<div>` attribute.

| Prop   | Type                        | Default     | Description                         |
| ------ | --------------------------- | ----------- | ----------------------------------- |
| `size` | `"default" \| "md" \| "lg"` | `"default"` | Control height, text and icon size. |

### InputGroupAddon

Accepts every native `<div>` attribute.

| Prop    | Type                                                             | Default          | Description          |
| ------- | ---------------------------------------------------------------- | ---------------- | -------------------- |
| `align` | `"inline-start" \| "inline-end" \| "block-start" \| "block-end"` | `"inline-start"` | Side of the control. |

### InputGroupButton

Accepts every prop of `Button` except `size`.

| Prop      | Type                                       | Default    | Description         |
| --------- | ------------------------------------------ | ---------- | ------------------- |
| `size`    | `"xs" \| "default" \| "icon-xs" \| "icon"` | `"xs"`     | Button size.        |
| `variant` | `Button` variant                           | `"ghost"`  | Button style.       |
| `type`    | `"button" \| "submit" \| "reset"`          | `"button"` | Native button type. |

### InputGroupInput, InputGroupTextarea, InputGroupText

Accept every prop of `Input`, `Textarea` and a native `<span>`.

### Attributes

| Attribute                         | Set on  | Effect                          |
| --------------------------------- | ------- | ------------------------------- |
| `data-slot="input-group"`         | Root    | Set automatically.              |
| `data-size`                       | Root    | Set automatically from `size`.  |
| `data-slot="input-group-addon"`   | Addon   | Set automatically.              |
| `data-align`                      | Addon   | Set automatically from `align`. |
| `data-slot="input-group-control"` | Control | Drives focus and error styling. |

## Variants

Input Group has no variants.

## Sizes

| Size      | Control height | Text | Icon |
| --------- | -------------- | ---- | ---- |
| `default` | 36px           | 14px | 16px |
| `md`      | 40px           | 16px | 20px |
| `lg`      | 44px           | 16px | 20px |

## Anatomy

```text
InputGroup
├── InputGroupInput or InputGroupTextarea
└── InputGroupAddon
    ├── Icon, Kbd or InputGroupText
    └── InputGroupButton
```

## States

| State    | Treatment                                                    |
| -------- | ------------------------------------------------------------ |
| Focus    | The group gets a 2px `ring-ring`.                            |
| Invalid  | The group gets `ring-destructive/40`, solid on focus.        |
| Disabled | The group goes `bg-secondary` and its addons go 50% opacity. |

## Required tokens

```css
@theme inline {
    --color-card: var(--card);
    --color-input: var(--input);
    --color-ring: var(--ring);
    --color-secondary: var(--secondary);
    --color-muted-foreground: var(--muted-foreground);
    --color-foreground: var(--foreground);
    --color-destructive: var(--destructive);
}
```

## Differences from shadcn

| Topic       | shadcn                           | Gantry                             |
| ----------- | -------------------------------- | ---------------------------------- |
| Sizes       | One height                       | `default`, `md`, `lg`              |
| Buttons     | `xs`, `sm`, `icon-xs`, `icon-sm` | `xs`, `default`, `icon-xs`, `icon` |
| Surface     | Bordered                         | Inset ring and `shadow-xs`         |
| Addon click | Focuses an `input` only          | Focuses an input or a textarea     |
| Icons       | `lucide-react`                   | `@untitledui/icons`                |

## Rules

- Do put the control before its addons.
- Do give an icon-only button an `aria-label`.
- Do set `size` on `InputGroup`, not on `InputGroupInput`.
- Do not nest a plain `Input` inside. It keeps its own ring.
- Do not import icons from `lucide-react`.

## Source

`components/ui/input-group.tsx`

```tsx
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps, MouseEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const borderlessControlClasses =
    "rounded-none bg-transparent shadow-none ring-0 focus-visible:ring-0 disabled:bg-transparent aria-invalid:ring-0";

function InputGroup({
    className,
    size = "default",
    ...props
}: ComponentProps<"div"> & { size?: "default" | "md" | "lg" }) {
    return (
        <div
            data-slot="input-group"
            data-size={size}
            role="group"
            className={cn(
                "group/input-group relative flex w-full min-w-0 items-center rounded-lg bg-card shadow-xs ring-1 ring-input transition-shadow duration-feedback ease-feedback ring-inset has-disabled:bg-secondary has-[[data-slot=input-group-control]:focus-visible]:ring-2 has-[[data-slot=input-group-control]:focus-visible]:ring-ring has-[[data-slot][aria-invalid=true]]:ring-destructive/40 has-[[data-slot][aria-invalid=true]:focus-visible]:ring-destructive has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:flex-col has-[>[data-align=inline-end]]:[&>input]:pe-2 has-[>[data-align=inline-start]]:[&>input]:ps-2",
                className,
            )}
            {...props}
        />
    );
}

const inputGroupAddonVariants = cva(
    "flex cursor-text items-center justify-center gap-2 text-sm text-muted-foreground select-none group-has-disabled/input-group:opacity-50 group-data-[size=lg]/input-group:text-base group-data-[size=md]/input-group:text-base [&>svg]:size-4 [&>svg]:stroke-[2.25px] [&>svg]:text-foreground/40 group-data-[size=lg]/input-group:[&>svg]:size-5 group-data-[size=lg]/input-group:[&>svg]:stroke-2 group-data-[size=md]/input-group:[&>svg]:size-5 group-data-[size=md]/input-group:[&>svg]:stroke-2",
    {
        variants: {
            align: {
                "inline-start": "order-first ps-3 has-[>button]:ps-1 has-[>kbd]:ps-1.5",
                "inline-end": "order-last pe-3 has-[>button]:pe-1 has-[>kbd]:pe-1.5",
                "block-start": "order-first w-full justify-start px-3 pt-2.5",
                "block-end": "order-last w-full justify-start px-2 pb-2",
            },
        },
        defaultVariants: {
            align: "inline-start",
        },
    },
);

function InputGroupAddon({
    className,
    align = "inline-start",
    ...props
}: ComponentProps<"div"> & VariantProps<typeof inputGroupAddonVariants>) {
    function handleFocusControl(event: MouseEvent<HTMLDivElement>) {
        if ((event.target as HTMLElement).closest("button")) return;

        event.currentTarget.parentElement
            ?.querySelector<HTMLElement>("[data-slot=input-group-control]")
            ?.focus();
    }

    return (
        <div
            role="group"
            data-slot="input-group-addon"
            data-align={align}
            className={cn(inputGroupAddonVariants({ align }), className)}
            onClick={handleFocusControl}
            {...props}
        />
    );
}

const inputGroupButtonVariants = cva("shadow-none", {
    variants: {
        size: {
            xs: "h-7 gap-1 rounded-md px-2 text-sm",
            default: "h-8 gap-1 rounded-md px-2.5 text-sm",
            "icon-xs": "size-7 rounded-md p-0",
            icon: "size-8 rounded-md p-0",
        },
    },
    defaultVariants: {
        size: "xs",
    },
});

function InputGroupButton({
    className,
    type = "button",
    variant = "ghost",
    size = "xs",
    ...props
}: Omit<ComponentProps<typeof Button>, "size" | "type"> &
    VariantProps<typeof inputGroupButtonVariants> & {
        type?: "button" | "submit" | "reset";
    }) {
    return (
        <Button
            type={type}
            data-size={size}
            variant={variant}
            className={cn(
                "[&_svg:not([class*='size-'])]:size-4",
                inputGroupButtonVariants({ size }),
                className,
            )}
            {...props}
        />
    );
}

function InputGroupText({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="input-group-text"
            className={cn(
                "flex items-center gap-2 text-sm text-muted-foreground group-data-[size=lg]/input-group:text-base group-data-[size=md]/input-group:text-base [&_svg]:pointer-events-none",
                className,
            )}
            {...props}
        />
    );
}

function InputGroupInput({ className, ...props }: ComponentProps<typeof Input>) {
    return (
        <Input
            data-slot="input-group-control"
            className={cn(
                borderlessControlClasses,
                "flex-1 group-data-[size=lg]/input-group:h-11 group-data-[size=lg]/input-group:px-3.5 group-data-[size=lg]/input-group:text-base group-data-[size=md]/input-group:h-10 group-data-[size=md]/input-group:text-base",
                className,
            )}
            {...props}
        />
    );
}

function InputGroupTextarea({ className, ...props }: ComponentProps<typeof Textarea>) {
    return (
        <Textarea
            data-slot="input-group-control"
            className={cn(borderlessControlClasses, "flex-1 resize-none", className)}
            {...props}
        />
    );
}

export {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupText,
    InputGroupInput,
    InputGroupTextarea,
};
```

## Links

- Interactive page: `/components/input-group`
- Untitled UI inputs: https://www.untitledui.com/react/components/inputs
- shadcn Input Group: https://ui.shadcn.com/docs/components/base/input-group
