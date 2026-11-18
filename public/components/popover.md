---
title: Popover
description: Shows rich content in a panel beside a trigger. A shadcn-compatible Popover in Gantry's theme.
base: base
component: true
---

# Popover

Shows rich content in a panel beside a trigger. Gantry's Popover keeps shadcn's six exports, built on Base UI, and shares Dropdown Menu's popup surface: `bg-popover`, a border ring and `shadow-lg`, with a quick fade and zoom.

## Quick reference

```tsx
import { Button } from "@/components/ui/button";
import {
    Popover,
    PopoverContent,
    PopoverDescription,
    PopoverHeader,
    PopoverTitle,
    PopoverTrigger,
} from "@/components/ui/popover";

<Popover>
    <PopoverTrigger render={<Button variant="outline" />}>Dimensions</PopoverTrigger>
    <PopoverContent>
        <PopoverHeader>
            <PopoverTitle>Dimensions</PopoverTitle>
            <PopoverDescription>Set the size of the layer.</PopoverDescription>
        </PopoverHeader>
        ...
    </PopoverContent>
</Popover>;
```

- The popover stays closed until the trigger is clicked.
- It opens below the trigger with a 4px gap and flips when there is no room.
- Escape and an outside click close it.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/popover
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/popover.json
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

2. Add `@import "tw-animate-css";` and the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Save the source in the [Source](#source) section as `components/ui/popover.tsx`.

4. Update the import paths to match your project.

## Usage

### Alignment

```tsx
<PopoverContent align="start">...</PopoverContent>
```

### Side

```tsx
<PopoverContent side="right" sideOffset={8}>
    ...
</PopoverContent>
```

### Controlled

```tsx
const [open, setOpen] = useState(false);

<Popover open={open} onOpenChange={setOpen}>
    ...
</Popover>;
```

### Wider

```tsx
<PopoverContent className="w-96">...</PopoverContent>
```

## API reference

### Popover

Accepts every prop of Base UI's `Popover.Root`.

| Prop           | Type                      | Default | Description                              |
| -------------- | ------------------------- | ------- | ---------------------------------------- |
| `open`         | `boolean`                 | none    | Controlled open state.                   |
| `defaultOpen`  | `boolean`                 | `false` | Initial uncontrolled state.              |
| `onOpenChange` | `(open, details) => void` | none    | Called when the popover opens or closes. |
| `modal`        | `boolean \| "trap-focus"` | `false` | Locks scroll and outside interaction.    |

### PopoverTrigger

Accepts every prop of Base UI's `Popover.Trigger`. Use `render` to make a Button the element.

### PopoverContent

Accepts every prop of Base UI's `Popover.Popup`, plus these positioner props.

| Prop          | Type                                     | Default    | Description                                |
| ------------- | ---------------------------------------- | ---------- | ------------------------------------------ |
| `side`        | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | Side of the trigger to open on.            |
| `sideOffset`  | `number`                                 | `4`        | Gap from the trigger, in pixels.           |
| `align`       | `"start" \| "center" \| "end"`           | `"center"` | Alignment along the trigger.               |
| `alignOffset` | `number`                                 | `0`        | Shift along the alignment axis.            |
| `className`   | `string`                                 | none       | Merged last, so its classes win conflicts. |

### PopoverHeader, PopoverTitle, PopoverDescription

`PopoverHeader` accepts every native `<div>` attribute. `PopoverTitle` and `PopoverDescription` label and describe the popup for screen readers.

### Attributes

| Attribute                     | Set on  | Effect                             |
| ----------------------------- | ------- | ---------------------------------- |
| `data-slot="popover-content"` | Popup   | Set automatically.                 |
| `data-side`                   | Popup   | Sets the slide direction.          |
| `data-open`, `data-closed`    | Popup   | Run the enter and exit animations. |
| `aria-expanded`               | Trigger | Set by Base UI.                    |

## Variants

Popover has no variants.

## Sizes

Popover has one size: 320px wide, 16px padding, 16px between parts.

## Anatomy

| Part        | Value                                                               | Purpose            |
| ----------- | ------------------------------------------------------------------- | ------------------ |
| Popup       | `w-80 rounded-xl bg-popover p-4 gap-4 shadow-lg ring-1 ring-border` | Holds the content. |
| Title       | `text-sm font-medium text-foreground`                               | Names the panel.   |
| Description | `text-sm text-muted-foreground`                                     | Explains it.       |

## States

| State   | Treatment                                                |
| ------- | -------------------------------------------------------- |
| Opening | Fades in, zooms from 95% and slides 2px, 150ms ease-out. |
| Closing | Fades out and zooms to 95%, 100ms ease-in.               |

## Required tokens

Popover reads these CSS variables. The values are Gantry's theme.

```css
@theme inline {
    --color-popover: var(--popover);
    --color-popover-foreground: var(--popover-foreground);
    --color-foreground: var(--foreground);
    --color-muted-foreground: var(--muted-foreground);
    --color-border: var(--border);
}

:root {
    --foreground: #171717;
    --card: #fbfbfb;
    --popover: var(--card);
    --popover-foreground: var(--foreground);
    --muted-foreground: #171717b0;
    --border: #1717171f;
}

.dark {
    --foreground: #ececec;
    --card: #1a1a1a;
    --muted-foreground: #ecececa8;
}
```

## Differences from shadcn

| Topic   | shadcn                            | Gantry                                       |
| ------- | --------------------------------- | -------------------------------------------- |
| Surface | `ring-foreground/10`, `shadow-md` | `ring-border`, `shadow-lg`, as Dropdown Menu |
| Size    | 288px, `p-2.5`, `rounded-lg`      | 320px, `p-4`, `rounded-xl`                   |
| Timing  | 100ms both ways                   | 150ms in, 100ms out, as Dropdown Menu        |
| Title   | Inherits color                    | `text-foreground`                            |

## Rules

- Do use a popover for content the user acts on, and a Tooltip for a short label.
- Do keep a popover small. Use a Sheet or Dialog for a full form.
- Do not open a popover on page load.

## Source

`components/ui/popover.tsx`

```tsx
import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import { cn } from "cn";
import type { ComponentProps } from "react";

function Popover({ ...props }: PopoverPrimitive.Root.Props) {
    return <PopoverPrimitive.Root data-slot="popover" {...props} />;
}

function PopoverTrigger({ ...props }: PopoverPrimitive.Trigger.Props) {
    return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />;
}

function PopoverContent({
    className,
    align = "center",
    alignOffset = 0,
    side = "bottom",
    sideOffset = 4,
    ...props
}: PopoverPrimitive.Popup.Props &
    Pick<PopoverPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">) {
    return (
        <PopoverPrimitive.Portal>
            <PopoverPrimitive.Positioner
                align={align}
                alignOffset={alignOffset}
                side={side}
                sideOffset={sideOffset}
                className="isolate z-50 outline-none"
            >
                <PopoverPrimitive.Popup
                    data-slot="popover-content"
                    className={cn(
                        "data-[side=bottom]:slide-in-from-top-0.5 data-[side=left]:slide-in-from-right-0.5 data-[side=right]:slide-in-from-left-0.5 data-[side=top]:slide-in-from-bottom-0.5 z-50 flex w-80 origin-(--transform-origin) flex-col gap-4 rounded-xl bg-popover p-4 text-sm text-popover-foreground shadow-lg ring-1 ring-border outline-none data-open:animate-in data-open:duration-quick data-open:ease-standard data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:duration-feedback data-closed:ease-leave data-closed:fade-out-0 data-closed:zoom-out-95",
                        className,
                    )}
                    {...props}
                />
            </PopoverPrimitive.Positioner>
        </PopoverPrimitive.Portal>
    );
}

function PopoverHeader({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="popover-header"
            className={cn("flex flex-col gap-0.5", className)}
            {...props}
        />
    );
}

function PopoverTitle({ className, ...props }: PopoverPrimitive.Title.Props) {
    return (
        <PopoverPrimitive.Title
            data-slot="popover-title"
            className={cn("text-sm font-medium text-foreground", className)}
            {...props}
        />
    );
}

function PopoverDescription({ className, ...props }: PopoverPrimitive.Description.Props) {
    return (
        <PopoverPrimitive.Description
            data-slot="popover-description"
            className={cn("text-sm text-muted-foreground", className)}
            {...props}
        />
    );
}

export { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger };
```

## Links

- Interactive page: `/components/popover`
- Base UI Popover: https://base-ui.com/react/components/popover
- shadcn Popover: https://ui.shadcn.com/docs/components/base/popover
