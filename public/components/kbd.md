---
title: Kbd
description: Shows a key or a keyboard shortcut. A shadcn-compatible Kbd with the Untitled UI look.
base: base
component: true
---

# Kbd

Shows a key or a keyboard shortcut. Gantry's Kbd keeps shadcn's two parts and takes the outlined shortcut chip from Untitled UI's input.

## Quick reference

```tsx
import { Kbd, KbdGroup } from "@/components/ui/kbd";

<KbdGroup>
    <Kbd>⌘</Kbd>
    <Kbd>K</Kbd>
</KbdGroup>;
```

- It only displays a key. It does not listen for the shortcut.
- Use `KbdGroup` for several keys pressed together.
- Inside a Tooltip, Kbd switches to the tooltip's colours on its own.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/kbd
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/kbd.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependency.

```bash
bun add cn
```

2. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Save the source in the [Source](#source) section as `components/ui/kbd.tsx`.

4. Update the import paths to match your project.

## Usage

### A single key

```tsx
<Kbd>Esc</Kbd>
```

### In a sentence

```tsx
<p>
    Press <Kbd>Enter</Kbd> to send.
</p>
```

### In a menu item

```tsx
<DropdownMenuItem>
    Rename
    <Kbd className="ms-auto">R</Kbd>
</DropdownMenuItem>
```

## API reference

### Kbd, KbdGroup

Each accepts every native `<kbd>` attribute.

### Attributes

| Attribute               | Set on | Effect             |
| ----------------------- | ------ | ------------------ |
| `data-slot="kbd"`       | Kbd    | Set automatically. |
| `data-slot="kbd-group"` | Group  | Set automatically. |

## Variants

Kbd has no variants.

## Sizes

Kbd has one size: 20px tall, at least 20px wide, with 12px text.

## Anatomy

```text
KbdGroup
└── Kbd
```

## States

Kbd has no states and ignores the pointer.

## Required tokens

```css
@theme inline {
    --color-muted-foreground: var(--muted-foreground);
    --color-border: var(--border);
    --color-primary-foreground: var(--primary-foreground);
}

:root {
    --muted-foreground: #171717b0;
    --border: #1717171f;
    --primary-foreground: #fbfbfb;
}

.dark {
    --muted-foreground: #ecececa8;
    --border: #ececec24;
    --primary-foreground: #171717;
}
```

## Differences from shadcn

| Topic   | shadcn         | Gantry                      |
| ------- | -------------- | --------------------------- |
| Surface | `bg-muted`     | Inset ring, no fill         |
| Tooltip | Filled overlay | Ring and text match Tooltip |

## Rules

- Do use `KbdGroup` for a combination.
- Do use symbols for modifiers on macOS, such as `⌘` and `⇧`.
- Do not use Kbd as a button. It ignores the pointer.

## Source

`components/ui/kbd.tsx`

```tsx
import { cn } from "cn";
import type { ComponentProps } from "react";

function Kbd({ className, ...props }: ComponentProps<"kbd">) {
    return (
        <kbd
            data-slot="kbd"
            className={cn(
                "pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded px-1 font-sans text-xs font-medium text-muted-foreground ring-1 ring-border select-none ring-inset in-data-[slot=tooltip-content]:text-primary-foreground/70 in-data-[slot=tooltip-content]:ring-primary-foreground/20 [&_svg:not([class*='size-'])]:size-3",
                className,
            )}
            {...props}
        />
    );
}

function KbdGroup({ className, ...props }: ComponentProps<"kbd">) {
    return (
        <kbd
            data-slot="kbd-group"
            className={cn("inline-flex items-center gap-1", className)}
            {...props}
        />
    );
}

export { Kbd, KbdGroup };
```

## Links

- Interactive page: `/components/kbd`
- Untitled UI inputs: https://www.untitledui.com/react/components/inputs
- shadcn Kbd: https://ui.shadcn.com/docs/components/base/kbd
