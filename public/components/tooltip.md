---
title: Tooltip
description: Explains a control when it is hovered or focused. A shadcn-compatible Tooltip with the Untitled UI look.
base: base
component: true
---

# Tooltip

Explains a control when it is hovered or focused. Gantry's Tooltip keeps shadcn's four exports, built on Base UI, and applies Untitled UI's surface, offset and hover delay in a monochrome theme.

## Quick reference

```tsx
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

<TooltipProvider>
    <Tooltip>
        <TooltipTrigger render={<Button variant="outline" />}>Save</TooltipTrigger>
        <TooltipContent>Save your changes</TooltipContent>
    </Tooltip>
</TooltipProvider>;
```

- Wrap the app once in `TooltipProvider`. Its `delay` is 300ms.
- Without a provider, Base UI's 600ms delay applies.
- `TooltipTrigger` renders a `<button>`. Use `render` to make another component the trigger.
- Tooltips have no arrow.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/tooltip
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/tooltip.json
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

3. Save the source in the [Source](#source) section as `components/ui/tooltip.tsx`.

4. Update the import paths to match your project.

## Usage

### Sides

```tsx
<TooltipContent side="right">Save your changes</TooltipContent>
```

### Always open

`open` makes the tooltip controlled. Leave it out for hover and focus.

```tsx
<Tooltip open>
    <TooltipTrigger render={<Button variant="outline" />}>Save</TooltipTrigger>
    <TooltipContent>Save your changes</TooltipContent>
</Tooltip>
```

### Supporting line

Put a second line in a `<p>`. It drops to `font-normal` at 70% opacity, and the vertical padding grows to 10px.

```tsx
<TooltipContent>
    Save your changes
    <p>Changes sync to every device.</p>
</TooltipContent>
```

### Icon button

```tsx
import { HelpCircle } from "@untitledui/icons";

<Tooltip>
    <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label="Help" />}>
        <HelpCircle />
    </TooltipTrigger>
    <TooltipContent>Get help</TooltipContent>
</Tooltip>;
```

## API reference

### TooltipProvider

| Prop         | Type     | Default | Description                                                     |
| ------------ | -------- | ------- | --------------------------------------------------------------- |
| `delay`      | `number` | `300`   | Milliseconds before opening on hover.                           |
| `closeDelay` | `number` | none    | Milliseconds before closing.                                    |
| `timeout`    | `number` | `400`   | Another tooltip opens instantly within this time after a close. |

### Tooltip

Accepts every prop of Base UI's `Tooltip.Root`.

| Prop                    | Type                               | Default  | Description                                 |
| ----------------------- | ---------------------------------- | -------- | ------------------------------------------- |
| `open`                  | `boolean`                          | none     | Controlled state.                           |
| `defaultOpen`           | `boolean`                          | `false`  | Initial uncontrolled state.                 |
| `onOpenChange`          | `(open: boolean, details) => void` | none     | Called when the tooltip opens or closes.    |
| `disabled`              | `boolean`                          | `false`  | Stops the tooltip from opening.             |
| `disableHoverablePopup` | `boolean`                          | `false`  | Closes when the pointer leaves the trigger. |
| `trackCursorAxis`       | `"none" \| "x" \| "y" \| "both"`   | `"none"` | Follows the cursor on an axis.              |

### TooltipTrigger

Accepts every prop of Base UI's `Tooltip.Trigger`.

| Prop           | Type                       | Default | Description                                    |
| -------------- | -------------------------- | ------- | ---------------------------------------------- |
| `render`       | `ReactElement \| function` | none    | Replaces the rendered `<button>`.              |
| `delay`        | `number`                   | `600`   | Overrides the provider delay for this trigger. |
| `closeDelay`   | `number`                   | `0`     | Milliseconds before closing.                   |
| `closeOnClick` | `boolean`                  | `true`  | Closes the tooltip when pressed.               |
| `disabled`     | `boolean`                  | `false` | Stops this trigger from opening the tooltip.   |

### TooltipContent

Accepts every prop of Base UI's `Tooltip.Popup`.

| Prop          | Type                                                                       | Default    | Description                                |
| ------------- | -------------------------------------------------------------------------- | ---------- | ------------------------------------------ |
| `side`        | `"top" \| "right" \| "bottom" \| "left" \| "inline-start" \| "inline-end"` | `"top"`    | Side of the trigger.                       |
| `sideOffset`  | `number`                                                                   | `6`        | Pixels from the trigger.                   |
| `align`       | `"start" \| "center" \| "end"`                                             | `"center"` | Alignment on the trigger's edge.           |
| `alignOffset` | `number`                                                                   | `0`        | Pixels along the edge.                     |
| `className`   | `string`                                                                   | none       | Merged last, so its classes win conflicts. |

### Attributes

| Attribute                     | Set on | Effect                                          |
| ----------------------------- | ------ | ----------------------------------------------- |
| `data-slot="tooltip-content"` | Popup  | Set automatically.                              |
| `data-open`                   | Popup  | Present while open. Runs the enter animation.   |
| `data-closed`                 | Popup  | Present while closing. Runs the exit animation. |
| `data-side`                   | Popup  | The side it landed on after collisions.         |
| `data-align`                  | Popup  | The alignment on that side.                     |
| `data-instant`                | Popup  | Present when animations should skip.            |

## Variants

Tooltip has no variants.

## Sizes

Tooltip has one size: 12px text, 10px side padding, 6px vertical padding and a 320px maximum width.

## Anatomy

| Part            | Value                                                                   | Purpose                    |
| --------------- | ----------------------------------------------------------------------- | -------------------------- |
| Surface         | `bg-primary`, `rounded-lg`, `shadow-lg`                                 | Inverted against the page. |
| Text            | `text-xs font-medium`, `text-primary-foreground`                        | Single line of help.       |
| Supporting line | `<p>`, `font-normal`, `text-primary-foreground/70`, `py-3` on the popup | Second line.               |
| Stack           | `flex-col items-start gap-1`                                            | Stacks a title and a line. |

## States

| State    | Treatment                                                     |
| -------- | ------------------------------------------------------------- |
| Entering | Fades, scales from 95% and moves 2px, 100ms linear.           |
| Exiting  | Fades and scales to 95%, 100ms linear.                        |
| Instant  | `data-instant` skips the animation between adjacent tooltips. |

## Required tokens

Tooltip reads these CSS variables. The values are Gantry's theme.

```css
@theme inline {
    --color-primary: var(--primary);
    --color-primary-foreground: var(--primary-foreground);
}

:root {
    --background: #f5f5f5;
    --foreground: #171717;
    --primary: var(--foreground);
    --primary-foreground: var(--background);
}

.dark {
    --background: #111111;
    --foreground: #ececec;
}
```

## Differences from shadcn

| Topic   | shadcn          | Gantry                   |
| ------- | --------------- | ------------------------ |
| Delay   | 0ms             | 300ms, from Untitled     |
| Offset  | 4px             | 6px, from Untitled       |
| Arrow   | Always rendered | None, Untitled's default |
| Radius  | `rounded-md`    | `rounded-lg`             |
| Padding | `px-3 py-1.5`   | `px-2.5 py-1.5`          |
| Weight  | Regular         | `font-medium`            |
| Shadow  | None            | `shadow-lg`              |
| Slide   | 8px             | 2px                      |

## Rules

- Do wrap the app once in `TooltipProvider`.
- Do use `render` so a `Button` stays the only button.
- Do keep the text to one short line.
- Do not put interactive content in a tooltip. Use a popover.
- Do not rely on a tooltip for information touch users need.

## Source

`components/ui/tooltip.tsx`

```tsx
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";
import { cn } from "cn";

function TooltipProvider({ delay = 300, ...props }: TooltipPrimitive.Provider.Props) {
    return <TooltipPrimitive.Provider data-slot="tooltip-provider" delay={delay} {...props} />;
}

function Tooltip({ ...props }: TooltipPrimitive.Root.Props) {
    return <TooltipPrimitive.Root data-slot="tooltip" {...props} />;
}

function TooltipTrigger({ ...props }: TooltipPrimitive.Trigger.Props) {
    return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

function TooltipContent({
    className,
    side = "top",
    sideOffset = 6,
    align = "center",
    alignOffset = 0,
    ...props
}: TooltipPrimitive.Popup.Props &
    Pick<TooltipPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">) {
    return (
        <TooltipPrimitive.Portal>
            <TooltipPrimitive.Positioner
                align={align}
                alignOffset={alignOffset}
                side={side}
                sideOffset={sideOffset}
                className="isolate z-50"
            >
                <TooltipPrimitive.Popup
                    data-slot="tooltip-content"
                    className={cn(
                        "data-[side=bottom]:slide-in-from-top-0.5 data-[side=inline-end]:slide-in-from-left-0.5 data-[side=inline-start]:slide-in-from-right-0.5 data-[side=left]:slide-in-from-right-0.5 data-[side=right]:slide-in-from-left-0.5 data-[side=top]:slide-in-from-bottom-0.5 z-50 flex w-fit max-w-xs origin-(--transform-origin) flex-col items-start gap-1 rounded-lg bg-primary px-2.5 py-1.5 text-xs font-medium text-primary-foreground shadow-lg duration-feedback ease-feedback has-[>p]:py-2.5 data-instant:duration-instant data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 [&>p]:font-normal [&>p]:text-primary-foreground/70",
                        className,
                    )}
                    {...props}
                />
            </TooltipPrimitive.Positioner>
        </TooltipPrimitive.Portal>
    );
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };
```

## Links

- Interactive page: `/components/tooltip`
- Base UI Tooltip: https://base-ui.com/react/components/tooltip
- shadcn Tooltip: https://ui.shadcn.com/docs/components/base/tooltip
