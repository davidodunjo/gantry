---
title: Scroll Area
description: Scrolls content with a matching scrollbar. A shadcn-compatible Scroll Area with Gantry's scrollbar look.
base: base
component: true
---

# Scroll Area

Scrolls content with a matching scrollbar. Gantry's Scroll Area keeps shadcn's two parts on Base UI, takes Anthropic's scroll rail, and shows the bar on hover or while scrolling.

## Quick reference

```tsx
import { ScrollArea } from "@/components/ui/scroll-area";

<ScrollArea className="h-48 w-48 rounded-xl ring-1 ring-border ring-inset">
    <div className="p-4">Long content</div>
</ScrollArea>;
```

- Give the area a height for vertical scrolling, or a width for horizontal.
- The vertical bar is built in. Add `<ScrollBar orientation="horizontal" />` as a child for horizontal.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/scroll-area
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/scroll-area.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add @base-ui/react cn
```

2. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Save the source in the [Source](#source) section as `components/ui/scroll-area.tsx`.

4. Update the import paths to match your project.

## Usage

### Horizontal

```tsx
<ScrollArea className="w-72">
    <div className="flex w-max gap-3 p-3">...</div>
    <ScrollBar orientation="horizontal" />
</ScrollArea>
```

## API reference

### ScrollArea

Accepts every prop of Base UI's `ScrollArea.Root`. `className` goes on the root.

### ScrollBar

Accepts every prop of Base UI's `ScrollArea.Scrollbar`.

| Prop          | Type                         | Default      | Description           |
| ------------- | ---------------------------- | ------------ | --------------------- |
| `orientation` | `"vertical" \| "horizontal"` | `"vertical"` | Direction of the bar. |

### Attributes

| Attribute                           | Set on    | Effect                                    |
| ----------------------------------- | --------- | ----------------------------------------- |
| `data-slot="scroll-area"`           | Root      | Set automatically.                        |
| `data-slot="scroll-area-viewport"`  | Viewport  | Set automatically.                        |
| `data-slot="scroll-area-scrollbar"` | Scrollbar | Set automatically.                        |
| `data-slot="scroll-area-thumb"`     | Thumb     | Set automatically.                        |
| `data-hovering`, `data-scrolling`   | Scrollbar | Set by Base UI. Either one shows the bar. |

## Variants

Scroll Area has no variants.

## Sizes

The scrollbar is a 6px rail inset 7px from the edge, with 6px corners, a tinted `--scrollbar-track` and a 20px-wide hit area.

## Anatomy

```text
ScrollArea
├── Viewport > children
├── ScrollBar > Thumb
└── Corner
```

## States

| State         | Treatment                                         |
| ------------- | ------------------------------------------------- |
| Idle          | Bar hidden.                                       |
| Hover, scroll | Bar fades in over 150ms, at once while scrolling. |
| Thumb hover   | Thumb goes to `--scrollbar-thumb-hover`.          |
| Focus         | 2px inset outline on the viewport.                |

## Required tokens

```css
:root {
    --scrollbar-track: color-mix(in srgb, var(--foreground) 12%, var(--background));
    --scrollbar-thumb: color-mix(in srgb, var(--foreground) 38%, var(--background));
    --scrollbar-thumb-hover: color-mix(in srgb, var(--foreground) 52%, var(--background));
}
```

## Differences from shadcn

| Topic      | shadcn       | Gantry                       |
| ---------- | ------------ | ---------------------------- |
| Visibility | Always shown | On hover or while scrolling  |
| Thumb      | `bg-border`  | The site's scrollbar colours |

## Rules

- Do set a height or width, or nothing scrolls.
- Do not nest a horizontal `ScrollBar` outside `ScrollArea`.

## Source

`components/ui/scroll-area.tsx`

```tsx
import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area";
import { cn } from "cn";

function ScrollArea({ className, children, ...props }: ScrollAreaPrimitive.Root.Props) {
    return (
        <ScrollAreaPrimitive.Root
            data-slot="scroll-area"
            className={cn("relative", className)}
            {...props}
        >
            <ScrollAreaPrimitive.Viewport
                data-slot="scroll-area-viewport"
                className="size-full rounded-[inherit] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
            >
                {children}
            </ScrollAreaPrimitive.Viewport>
            <ScrollBar />
            <ScrollAreaPrimitive.Corner />
        </ScrollAreaPrimitive.Root>
    );
}

function ScrollBar({
    className,
    orientation = "vertical",
    ...props
}: ScrollAreaPrimitive.Scrollbar.Props) {
    return (
        <ScrollAreaPrimitive.Scrollbar
            data-slot="scroll-area-scrollbar"
            orientation={orientation}
            className={cn(
                "pointer-events-none m-[7px] flex touch-none justify-center rounded-md bg-(--scrollbar-track) opacity-0 transition-opacity duration-quick ease-feedback select-none before:absolute before:content-[''] data-hovering:pointer-events-auto data-hovering:opacity-100 data-scrolling:pointer-events-auto data-scrolling:opacity-100 data-scrolling:duration-instant data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:flex-col data-[orientation=horizontal]:before:h-5 data-[orientation=horizontal]:before:w-full data-[orientation=vertical]:w-1.5 data-[orientation=vertical]:before:h-full data-[orientation=vertical]:before:w-5",
                className,
            )}
            {...props}
        >
            <ScrollAreaPrimitive.Thumb
                data-slot="scroll-area-thumb"
                className="relative flex-1 rounded-[inherit] bg-(--scrollbar-thumb) transition-colors duration-feedback ease-feedback hover:bg-(--scrollbar-thumb-hover)"
            />
        </ScrollAreaPrimitive.Scrollbar>
    );
}

export { ScrollArea, ScrollBar };
```

## Links

- Interactive page: `/components/scroll-area`
- Base UI Scroll Area: https://base-ui.com/react/components/scroll-area
- shadcn Scroll Area: https://ui.shadcn.com/docs/components/base/scroll-area
