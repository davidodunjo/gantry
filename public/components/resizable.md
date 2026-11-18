---
title: Resizable
description: Splits a space into panels people can resize. A shadcn-compatible Resizable with the Untitled UI look.
base: base
component: true
---

# Resizable

Splits a space into panels people can resize. Gantry's Resizable keeps shadcn's three parts on `react-resizable-panels` 4. Untitled UI has no resizable panels, so Gantry draws the handle in its own language: a 1px line that darkens on hover and drag, and an optional ringed grip that grows as it is used.

## Quick reference

```tsx
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";

<ResizablePanelGroup className="h-56 w-96 rounded-xl bg-card ring-1 ring-border">
    <ResizablePanel defaultSize="40%">Sidebar</ResizablePanel>
    <ResizableHandle withHandle />
    <ResizablePanel defaultSize="60%">Content</ResizablePanel>
</ResizablePanelGroup>;
```

- Default orientation: `horizontal`. Set `orientation="vertical"` to stack panels.
- Sizes take strings: `"40%"` is a percentage. A bare number is pixels.
- The group fills its parent by default. Size classes such as `h-56` override that.
- The handle takes keyboard focus. Arrow keys move it 5% a press.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/resizable
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/resizable.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add react-resizable-panels cn
```

2. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Save the source in the [Source](#source) section as `components/ui/resizable.tsx`.

4. Update the import paths to match your project.

## Usage

### Vertical

```tsx
<ResizablePanelGroup orientation="vertical" className="h-56">
    <ResizablePanel defaultSize="30%">Header</ResizablePanel>
    <ResizableHandle />
    <ResizablePanel defaultSize="70%">Content</ResizablePanel>
</ResizablePanelGroup>
```

### Nested

```tsx
<ResizablePanelGroup className="h-56">
    <ResizablePanel defaultSize="40%">Sidebar</ResizablePanel>
    <ResizableHandle />
    <ResizablePanel defaultSize="60%">
        <ResizablePanelGroup orientation="vertical">
            <ResizablePanel defaultSize="50%">Editor</ResizablePanel>
            <ResizableHandle />
            <ResizablePanel defaultSize="50%">Terminal</ResizablePanel>
        </ResizablePanelGroup>
    </ResizablePanel>
</ResizablePanelGroup>
```

### Limits and collapsing

```tsx
<ResizablePanel defaultSize="25%" minSize="15%" maxSize="40%" collapsible collapsedSize="0%">
    …
</ResizablePanel>
```

### Remembering the layout

```tsx
const { defaultLayout, onLayoutChanged } = useDefaultLayout({
    id: "editor",
    storage: localStorage,
});

<ResizablePanelGroup defaultLayout={defaultLayout} onLayoutChanged={onLayoutChanged}>
    …
</ResizablePanelGroup>;
```

## API reference

### ResizablePanelGroup

Accepts every `Group` prop from `react-resizable-panels`.

| Prop              | Type                             | Default        | Description                                |
| ----------------- | -------------------------------- | -------------- | ------------------------------------------ |
| `orientation`     | `"horizontal" \| "vertical"`     | `"horizontal"` | Direction the panels sit in.               |
| `defaultLayout`   | `Layout`                         | none           | Starting sizes, such as a saved layout.    |
| `onLayoutChange`  | `(layout: Layout) => void`       | none           | Fires while resizing.                      |
| `onLayoutChanged` | `(layout: Layout, meta) => void` | none           | Fires once a resize ends.                  |
| `disabled`        | `boolean`                        | `false`        | Locks every panel.                         |
| `className`       | `string`                         | none           | Merged last, so its classes win conflicts. |

### ResizablePanel

Accepts every `Panel` prop.

| Prop            | Type                           | Default | Description                             |
| --------------- | ------------------------------ | ------- | --------------------------------------- |
| `defaultSize`   | `number \| string`             | even    | Starting size. `"40%"` or pixels.       |
| `minSize`       | `number \| string`             | none    | Smallest size.                          |
| `maxSize`       | `number \| string`             | none    | Largest size.                           |
| `collapsible`   | `boolean`                      | `false` | Lets the panel snap to `collapsedSize`. |
| `collapsedSize` | `number \| string`             | `0`     | Size when collapsed.                    |
| `onResize`      | `(size, id, prevSize) => void` | none    | Fires when this panel's size changes.   |

### ResizableHandle

Accepts every `Separator` prop.

| Prop         | Type      | Default | Description                        |
| ------------ | --------- | ------- | ---------------------------------- |
| `withHandle` | `boolean` | `false` | Draws a grip at the line's middle. |
| `disabled`   | `boolean` | `false` | Locks this handle.                 |

### Attributes

| Attribute                           | Set on | Effect                                                |
| ----------------------------------- | ------ | ----------------------------------------------------- |
| `data-slot="resizable-panel-group"` | Group  | Set automatically, with `aria-orientation`.           |
| `data-slot="resizable-panel"`       | Panel  | Set automatically.                                    |
| `data-slot="resizable-handle"`      | Handle | Set automatically.                                    |
| `data-separator`                    | Handle | `inactive`, `hover`, `active`, `focus` or `disabled`. |
| `aria-orientation`                  | Handle | The line's direction, the opposite of the group's.    |

## Variants

| Handle | Look                                                          |
| ------ | ------------------------------------------------------------- |
| Line   | A 1px `bg-border` line with a 12px hit area.                  |
| Grip   | The line plus a 6px by 24px `bg-card` pill with `ring-input`. |

## Sizes

Resizable has one size. The line is 1px, its hit area 12px, and the grip 6px by 24px, growing to 32px on hover and drag.

## Anatomy

```text
ResizablePanelGroup
├── ResizablePanel
├── ResizableHandle
└── ResizablePanel
    └── ResizablePanelGroup (optional, nested)
```

## States

| State    | Look                                                            |
| -------- | --------------------------------------------------------------- |
| Hover    | Line to `foreground/20`; grip grows to 32px.                    |
| Dragging | Line to `foreground/30`; grip fills with it and loses its ring. |
| Focus    | 2px `outline-ring`, offset 2px.                                 |

Changes take 100ms, linear.

## Required tokens

```css
@theme inline {
    --color-foreground: var(--foreground);
    --color-card: var(--card);
    --color-border: var(--border);
    --color-input: var(--input);
    --color-ring: var(--ring);
}

:root {
    --foreground: #171717;
    --card: #fbfbfb;
    --border: #1717171f;
    --input: color-mix(in srgb, var(--foreground) 18%, transparent);
    --ring: var(--muted-foreground);
}

.dark {
    --foreground: #ececec;
    --card: #1a1a1a;
    --border: #ececec24;
}
```

## Differences from shadcn

| Topic      | shadcn                                     | Gantry                                               |
| ---------- | ------------------------------------------ | ---------------------------------------------------- |
| Group size | Library's inline `100%` beats size classes | Inline size removed, so `h-*` and `w-*` classes work |
| Hit area   | 4px                                        | 12px                                                 |
| Grip       | A flat 4px by 24px `bg-border` bar         | A ringed `bg-card` pill that grows on hover and drag |
| Feedback   | None on hover or drag                      | Line darkens on hover and drag                       |
| Focus      | 1px ring                                   | 2px `outline-ring`, offset 2px                       |
| Group      | No `aria-orientation`                      | `aria-orientation` set from `orientation`            |

## Rules

- Do give the group a height, or put it in a parent that has one.
- Do set `minSize` on panels whose content breaks when narrow.
- Do use `withHandle` when the line is hard to find, such as between two plain surfaces.
- Do not nest more than two levels.

## Source

`components/ui/resizable.tsx`

```tsx
import { cn } from "cn";
import * as ResizablePrimitive from "react-resizable-panels";

function ResizablePanelGroup({
    className,
    orientation,
    style,
    ...props
}: ResizablePrimitive.GroupProps) {
    return (
        <ResizablePrimitive.Group
            data-slot="resizable-panel-group"
            aria-orientation={orientation ?? "horizontal"}
            orientation={orientation}
            className={cn("flex h-full w-full aria-[orientation=vertical]:flex-col", className)}
            // The library sets an inline 100% size, which would beat a size class.
            style={{ height: undefined, width: undefined, ...style }}
            {...props}
        />
    );
}

function ResizablePanel({ ...props }: ResizablePrimitive.PanelProps) {
    return <ResizablePrimitive.Panel data-slot="resizable-panel" {...props} />;
}

function ResizableHandle({
    withHandle,
    className,
    ...props
}: ResizablePrimitive.SeparatorProps & {
    withHandle?: boolean;
}) {
    return (
        <ResizablePrimitive.Separator
            data-slot="resizable-handle"
            className={cn(
                "group/resizable-handle relative flex w-px items-center justify-center bg-border transition-colors duration-feedback ease-feedback after:absolute after:inset-y-0 after:left-1/2 after:w-3 after:-translate-x-1/2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-[orientation=horizontal]:h-px aria-[orientation=horizontal]:w-full aria-[orientation=horizontal]:after:left-0 aria-[orientation=horizontal]:after:h-3 aria-[orientation=horizontal]:after:w-full aria-[orientation=horizontal]:after:translate-x-0 aria-[orientation=horizontal]:after:-translate-y-1/2 data-[separator=active]:bg-foreground/30 data-[separator=hover]:bg-foreground/20 [&[aria-orientation=horizontal]>div]:rotate-90",
                className,
            )}
            {...props}
        >
            {withHandle && (
                <div className="z-10 flex h-6 w-1.5 shrink-0 rounded-full bg-card shadow-xs ring-1 ring-input transition-[height,background-color] duration-feedback ease-feedback ring-inset group-data-[separator=active]/resizable-handle:h-8 group-data-[separator=active]/resizable-handle:bg-foreground/30 group-data-[separator=active]/resizable-handle:ring-transparent group-data-[separator=hover]/resizable-handle:h-8" />
            )}
        </ResizablePrimitive.Separator>
    );
}

export { ResizableHandle, ResizablePanel, ResizablePanelGroup };
```

## Links

- Interactive page: `/components/resizable`
- shadcn Resizable: https://ui.shadcn.com/docs/components/base/resizable
- react-resizable-panels: https://react-resizable-panels.vercel.app
