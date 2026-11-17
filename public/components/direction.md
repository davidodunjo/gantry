---
title: Direction
description: Tells every component inside it which way text reads. A shadcn-compatible Direction provider for Gantry.
base: base
component: true
---

# Direction

Tells every component inside it which way text reads. Direction is Base UI's `DirectionProvider`, re-exported as shadcn does. It renders nothing. It tells Base UI components such as Slider, Select, Menu, Navigation Menu and Scroll Area to flip their keyboard keys and positioning for right-to-left text.

## Quick reference

```tsx
import { DirectionProvider } from "@/components/ui/direction";

<DirectionProvider direction="rtl">
    <div dir="rtl">
        <App />
    </div>
</DirectionProvider>;
```

- Default direction: `ltr`.
- Renders no element. Set the HTML `dir` attribute yourself, usually on `<html>`, so CSS logical properties flip too.
- `useDirection()` reads the current direction inside the provider.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/direction
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/direction.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependency.

```bash
bun add @base-ui/react
```

2. Save the source in the [Source](#source) section as `components/ui/direction.tsx`.

3. Update the import paths to match your project.

## Usage

### Wrap the app

Set both the provider and the `dir` attribute from one value.

```tsx
const direction = locale === "ar" ? "rtl" : "ltr";

document.documentElement.dir = direction;

<DirectionProvider direction={direction}>
    <App />
</DirectionProvider>;
```

### Read the direction

```tsx
import { useDirection } from "@/components/ui/direction";

function Chevron() {
    const direction = useDirection();
    return direction === "rtl" ? <ChevronLeft /> : <ChevronRight />;
}
```

## API reference

### DirectionProvider

| Prop        | Type             | Default | Description                        |
| ----------- | ---------------- | ------- | ---------------------------------- |
| `direction` | `"ltr" \| "rtl"` | `"ltr"` | The reading direction of the text. |
| `children`  | `ReactNode`      | none    | The components it applies to.      |

### useDirection

Returns `"ltr" | "rtl"`, the nearest provider's direction, or `"ltr"` outside any provider.

## Variants

Direction has no variants.

## Sizes

Direction has no sizes. It renders nothing.

## Anatomy

```text
DirectionProvider (no element)
└── your components
```

## States

| Direction | Effect on Base UI components                                                                                                         |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `ltr`     | Default behaviour.                                                                                                                   |
| `rtl`     | Arrow keys flip in Slider, Tabs, Toggle Group and menus. Popups and submenus open on the mirrored side. Slider fills from the right. |

The provider changes behaviour only. Layout flips come from the `dir` attribute and the logical utilities Gantry already uses, such as `ps-*`, `me-*`, `start-*` and `text-start`.

## Required tokens

Direction uses no tokens.

## Differences from shadcn

| Topic   | shadcn                                   | Gantry             |
| ------- | ---------------------------------------- | ------------------ |
| Source  | Re-exports Base UI's `DirectionProvider` | The same re-export |
| Exports | `DirectionProvider`, `useDirection`      | The same           |

## Rules

- Do set the `dir` attribute alongside the provider. The provider alone does not flip layout.
- Do use logical utilities, such as `ps-4` and `ms-auto`, in your own components so they flip too.
- Do not nest providers with different directions unless a region really reads the other way.

## Source

`components/ui/direction.tsx`

```tsx
export { DirectionProvider, useDirection } from "@base-ui/react/direction-provider";
```

## Links

- Interactive page: `/components/direction`
- Base UI Direction Provider: https://base-ui.com/react/utils/direction-provider
- shadcn Direction: https://ui.shadcn.com/docs/components/base/direction
