---
title: Label
description: Names a form control. A shadcn-compatible Label with the Untitled UI look.
base: base
component: true
---

# Label

Names a form control. Gantry's Label keeps shadcn's `Label` export and renders a native `<label>` with the Untitled UI type style in a monochrome theme.

## Quick reference

```tsx
import { Label } from "@/components/ui/label";

<Label htmlFor="email">Email</Label>;
```

- Renders a `<label>`. It has no variants and no sizes.
- 14px, medium weight, `text-foreground/80`.
- Dims when the control before it is disabled, or when a parent `group` has `data-disabled="true"`.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/label
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/label.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add cn
```

2. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Save the source in the [Source](#source) section as `components/ui/label.tsx`.

4. Update the import paths to match your project.

## Usage

### After a control

Put the label after a `peer` control and it dims with that control. Gantry's Checkbox, Switch and RadioGroupItem are all `peer` controls. `id` goes on the hidden input, so `htmlFor` works.

```tsx
<div className="flex items-center gap-2">
    <Checkbox id="terms" disabled />
    <Label htmlFor="terms">Accept terms</Label>
</div>
```

### Required

The label adds a muted `*` on its own when the control after it, or the `peer` control before it, is `required`. A control after it with `aria-required="true"`, such as a Select trigger, counts too. It turns `text-destructive` when that control has `aria-invalid`.

```tsx
<Label htmlFor="email">Email</Label>
<Input id="email" required />
```

### Help icon

Put a tooltip trigger inside the label. Its icon is 16px at `text-foreground/40` and sits after the `*`.

```tsx
import { HelpCircle } from "@untitledui/icons";

<Label htmlFor="email">
    Email
    <Tooltip>
        <TooltipTrigger aria-label="About email">
            <HelpCircle />
        </TooltipTrigger>
        <TooltipContent>Used for sign-in only.</TooltipContent>
    </Tooltip>
</Label>;
```

### Before a control

A label above a field cannot follow it with `peer`, so set `data-disabled="true"` on a parent with the `group` class.

```tsx
<div className="group grid gap-1.5" data-disabled="true">
    <Label htmlFor="email">Email</Label>
    <Input id="email" disabled />
</div>
```

## API reference

### Label

Accepts every native `<label>` attribute.

| Prop        | Type     | Default | Description                                |
| ----------- | -------- | ------- | ------------------------------------------ |
| `htmlFor`   | `string` | none    | The `id` of the control it names.          |
| `className` | `string` | none    | Merged last, so its classes win conflicts. |

### Attributes

| Attribute              | Set on       | Effect                                     |
| ---------------------- | ------------ | ------------------------------------------ |
| `data-slot="label"`    | Label        | Set automatically.                         |
| `data-disabled="true"` | Parent group | Dims the label and ignores pointer events. |
| `disabled`             | Peer control | Dims the label for native controls.        |
| `data-disabled`        | Peer control | Dims the label for Base UI controls.       |

## Variants

Label has no variants.

## Sizes

Label has one size: 14px text on a 20px line. Set `className="text-base"` beside a medium control.

## Anatomy

| Part  | Value                          | Purpose                          |
| ----- | ------------------------------ | -------------------------------- |
| Label | `text-sm font-medium`          | Type style.                      |
| Color | `text-foreground/80`           | Untitled's secondary text.       |
| Gap   | `gap-0.5`, `flex items-center` | Spaces an inline icon or marker. |

## States

| State    | Treatment                                                  |
| -------- | ---------------------------------------------------------- |
| Disabled | 50% opacity. The cursor is `not-allowed` beside a peer.    |
| Required | A muted `*` after the text, from the control's `required`. |
| Invalid  | The `*` turns `text-destructive`.                          |

## Required tokens

Label reads this CSS variable. The value is Gantry's theme.

```css
@theme inline {
    --color-foreground: var(--foreground);
}

:root {
    --foreground: #171717;
}

.dark {
    --foreground: #ececec;
}
```

## Differences from shadcn

| Topic    | shadcn               | Gantry                                               |
| -------- | -------------------- | ---------------------------------------------------- |
| Line     | `leading-none`       | 20px line, from Untitled                             |
| Gap      | `gap-2`              | `gap-0.5`, from Untitled                             |
| Color    | Inherits             | `text-foreground/80`                                 |
| Disabled | `peer-disabled` only | `peer-disabled` and `peer-data-disabled` for Base UI |
| Required | None                 | Automatic `*`, from Untitled                         |
| Help     | None                 | Styles a tooltip trigger icon inside the label       |

## Rules

- Do point `htmlFor` at the control's `id`.
- Do use `data-disabled="true"` on a `group` parent when the label comes before the control.
- Do not use a Label for text that names nothing. Use a paragraph.

## Source

`components/ui/label.tsx`

```tsx
import { cn } from "cn";
import type { ComponentProps } from "react";

function Label({ className, ...props }: ComponentProps<"label">) {
    return (
        <label
            data-slot="label"
            className={cn(
                "flex cursor-default items-center gap-0.5 text-sm font-medium text-foreground/80 select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50 peer-data-disabled:cursor-not-allowed peer-data-disabled:opacity-50 after:order-1 peer-required:after:text-muted-foreground peer-required:after:content-['*'] peer-aria-invalid:after:text-destructive! peer-data-required:after:text-muted-foreground peer-data-required:after:content-['*'] has-[+[aria-invalid=true]]:after:text-destructive! has-[+[aria-required=true]]:after:text-muted-foreground has-[+[aria-required=true]]:after:content-['*'] has-[+[required]]:after:text-muted-foreground has-[+[required]]:after:content-['*'] [&_button]:rounded-sm [&_button:hover_svg]:text-foreground/55 [&_svg]:size-4 [&_svg]:text-foreground/40 [&_svg]:transition-colors [&_svg]:duration-feedback [&_svg]:ease-feedback [&>button]:order-2",
                className,
            )}
            {...props}
        />
    );
}

export { Label };
```

## Links

- Interactive page: `/components/label`
- shadcn Label: https://ui.shadcn.com/docs/components/base/label
