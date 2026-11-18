---
title: Hover Card
description: Previews a link when you hover over it. A shadcn-compatible Hover Card with the Untitled UI look.
base: base
component: true
---

# Hover Card

Previews a link when you hover over it. Gantry's Hover Card keeps shadcn's three parts on Base UI's Preview Card, with Popover's surface and timing.

## Quick reference

```tsx
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";

<HoverCard>
    <HoverCardTrigger href="/olivia">@olivia</HoverCardTrigger>
    <HoverCardContent>Product Designer</HoverCardContent>
</HoverCard>;
```

- Stays closed until hover or keyboard focus. Never open it on mount.
- The trigger is an `<a>`, and needs an `href`.
- Hover content is a bonus. Anything essential must also be reachable from the link.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/hover-card
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/hover-card.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add @base-ui/react cn tw-animate-css
```

2. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Save the source in the [Source](#source) section as `components/ui/hover-card.tsx`.

4. Update the import paths to match your project.

## Usage

### Placement

```tsx
<HoverCardContent side="top" align="start">
    ...
</HoverCardContent>
```

### Timing

```tsx
<HoverCardTrigger href="/olivia" delay={100} closeDelay={0}>
    @olivia
</HoverCardTrigger>
```

## API reference

### HoverCard

Accepts every prop of Base UI's `PreviewCard.Root`, including `open`, `defaultOpen` and `onOpenChange`.

### HoverCardTrigger

Accepts every prop of Base UI's `PreviewCard.Trigger`.

| Prop         | Type     | Default | Description                  |
| ------------ | -------- | ------- | ---------------------------- |
| `delay`      | `number` | `300`   | Milliseconds before opening. |
| `closeDelay` | `number` | `150`   | Milliseconds before closing. |

### HoverCardContent

Accepts every prop of Base UI's `PreviewCard.Popup`.

| Prop          | Type                                     | Default    | Description               |
| ------------- | ---------------------------------------- | ---------- | ------------------------- |
| `side`        | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | Side of the trigger.      |
| `sideOffset`  | `number`                                 | `4`        | Gap from the trigger.     |
| `align`       | `"start" \| "center" \| "end"`           | `"center"` | Alignment along the side. |
| `alignOffset` | `number`                                 | `4`        | Offset along the side.    |

### Attributes

| Attribute                        | Set on  | Effect             |
| -------------------------------- | ------- | ------------------ |
| `data-slot="hover-card"`         | Root    | Set automatically. |
| `data-slot="hover-card-trigger"` | Trigger | Set automatically. |
| `data-slot="hover-card-content"` | Popup   | Set automatically. |

## Variants

Hover Card has no variants.

## Sizes

The popup is 288px wide and never wider than the screen minus 32px. Change it with a `w-*` class.

## Anatomy

```text
HoverCard
├── HoverCardTrigger
└── HoverCardContent
```

## States

| State  | Treatment                               |
| ------ | --------------------------------------- |
| Open   | Fades and zooms in from 95% over 150ms. |
| Closed | Fades and zooms out over 100ms.         |

## Required tokens

```css
@theme inline {
    --color-popover: var(--popover);
    --color-popover-foreground: var(--popover-foreground);
    --color-border: var(--border);
}

:root {
    --card: #fbfbfb;
    --foreground: #171717;
    --popover: var(--card);
    --popover-foreground: var(--foreground);
    --border: #1717171f;
}

.dark {
    --card: #1a1a1a;
    --foreground: #ececec;
    --border: #ececec24;
}
```

## Differences from shadcn

| Topic   | shadcn           | Gantry                            |
| ------- | ---------------- | --------------------------------- |
| Surface | Popover ring     | Popover's 12px corners and shadow |
| Width   | 256px            | 288px, capped to the screen       |
| Timing  | Base UI defaults | Opens in 300ms, closes in 150ms   |

## Rules

- Do give the trigger an `href`.
- Do keep essential actions reachable without hovering.
- Do not add an open control to a playground.
- Do not import icons from `lucide-react`.

## Source

`components/ui/hover-card.tsx`

```tsx
import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card";
import { cn } from "cn";

function HoverCard({ ...props }: PreviewCardPrimitive.Root.Props) {
    return <PreviewCardPrimitive.Root data-slot="hover-card" {...props} />;
}

function HoverCardTrigger({
    delay = 300,
    closeDelay = 150,
    ...props
}: PreviewCardPrimitive.Trigger.Props) {
    return (
        <PreviewCardPrimitive.Trigger
            data-slot="hover-card-trigger"
            delay={delay}
            closeDelay={closeDelay}
            {...props}
        />
    );
}

function HoverCardContent({
    className,
    side = "bottom",
    sideOffset = 4,
    align = "center",
    alignOffset = 4,
    ...props
}: PreviewCardPrimitive.Popup.Props &
    Pick<PreviewCardPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">) {
    return (
        <PreviewCardPrimitive.Portal data-slot="hover-card-portal">
            <PreviewCardPrimitive.Positioner
                align={align}
                alignOffset={alignOffset}
                side={side}
                sideOffset={sideOffset}
                className="isolate z-50 outline-none"
            >
                <PreviewCardPrimitive.Popup
                    data-slot="hover-card-content"
                    className={cn(
                        "data-[side=bottom]:slide-in-from-top-0.5 data-[side=left]:slide-in-from-right-0.5 data-[side=right]:slide-in-from-left-0.5 data-[side=top]:slide-in-from-bottom-0.5 z-50 w-72 max-w-[calc(100vw-2rem)] origin-(--transform-origin) rounded-xl bg-popover p-4 text-sm text-popover-foreground shadow-lg ring-1 ring-border outline-none data-open:animate-in data-open:duration-quick data-open:ease-standard data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:duration-feedback data-closed:ease-leave data-closed:fade-out-0 data-closed:zoom-out-95",
                        className,
                    )}
                    {...props}
                />
            </PreviewCardPrimitive.Positioner>
        </PreviewCardPrimitive.Portal>
    );
}

export { HoverCard, HoverCardTrigger, HoverCardContent };
```

## Links

- Interactive page: `/components/hover-card`
- Base UI Preview Card: https://base-ui.com/react/components/preview-card
- shadcn Hover Card: https://ui.shadcn.com/docs/components/base/hover-card
