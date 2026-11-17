---
title: Sheet
description: Slides a panel in from the edge of the screen. A shadcn-compatible Sheet with the Untitled UI look.
base: base
component: true
---

# Sheet

Slides a panel in from the edge of the screen. Gantry's Sheet keeps shadcn's eight exports, built on Base UI's Dialog, and applies Untitled UI's slideout menu: a blurred overlay, a 400px card panel with `shadow-xl`, and a footer separated by a hairline.

## Quick reference

```tsx
import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";

<Sheet>
    <SheetTrigger render={<Button variant="outline" />}>Edit profile</SheetTrigger>
    <SheetContent>
        <SheetHeader>
            <SheetTitle>Edit profile</SheetTitle>
            <SheetDescription>Update how your name and email appear.</SheetDescription>
        </SheetHeader>
        <div className="grid gap-4 px-4 md:px-6">...</div>
        <SheetFooter>
            <SheetClose render={<Button variant="outline" />}>Cancel</SheetClose>
            <Button>Save changes</Button>
        </SheetFooter>
    </SheetContent>
</Sheet>;
```

- The sheet stays closed until the trigger is clicked.
- `SheetContent` renders the portal, overlay and close button.
- `side` picks the edge: `right` (default), `left`, `top` or `bottom`.
- The header and footer carry their own padding, so give the body `px-4 md:px-6` to line up.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/sheet
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/sheet.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add @base-ui/react @untitledui/icons cn
```

2. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Add [Button](/components/button.md) if you have not.

4. Save the source in the [Source](#source) section as `components/ui/sheet.tsx`.

5. Update the import paths to match your project.

## Usage

### Side

```tsx
<SheetContent side="left">...</SheetContent>
```

### No close button

```tsx
<SheetContent showCloseButton={false}>...</SheetContent>
```

### Controlled

```tsx
const [open, setOpen] = useState(false);

<Sheet open={open} onOpenChange={setOpen}>
    ...
</Sheet>;
```

### Wider

```tsx
<SheetContent className="data-[side=right]:max-w-140">...</SheetContent>
```

## API reference

### Sheet

Accepts every prop of Base UI's `Dialog.Root`.

| Prop                      | Type                      | Default | Description                               |
| ------------------------- | ------------------------- | ------- | ----------------------------------------- |
| `open`                    | `boolean`                 | none    | Controlled open state.                    |
| `defaultOpen`             | `boolean`                 | `false` | Initial uncontrolled state.               |
| `onOpenChange`            | `(open, details) => void` | none    | Called when the sheet opens or closes.    |
| `modal`                   | `boolean \| "trap-focus"` | `true`  | Locks scroll and outside interaction.     |
| `disablePointerDismissal` | `boolean`                 | `false` | Keeps the sheet open on an outside click. |

### SheetTrigger, SheetClose

Accept every prop of Base UI's `Dialog.Trigger` and `Dialog.Close`. Use `render` to make a Button the element.

### SheetContent

Accepts every prop of Base UI's `Dialog.Popup`.

| Prop              | Type                                     | Default   | Description                                |
| ----------------- | ---------------------------------------- | --------- | ------------------------------------------ |
| `side`            | `"right" \| "left" \| "top" \| "bottom"` | `"right"` | The edge the panel slides from.            |
| `showCloseButton` | `boolean`                                | `true`    | Shows the X button in the top corner.      |
| `className`       | `string`                                 | none      | Merged last, so its classes win conflicts. |

### SheetHeader, SheetFooter, SheetTitle, SheetDescription

`SheetHeader` and `SheetFooter` accept every native `<div>` attribute. `SheetTitle` and `SheetDescription` name and describe the sheet for screen readers.

### Attributes

| Attribute                                  | Set on         | Effect                              |
| ------------------------------------------ | -------------- | ----------------------------------- |
| `data-slot="sheet-content"`                | Popup          | Set automatically.                  |
| `data-side`                                | Popup          | Positions and sizes the panel.      |
| `data-starting-style`, `data-ending-style` | Popup, overlay | Run the enter and exit transitions. |

## Variants

Sheet has no variants. `side` sets the edge.

## Sizes

From Untitled. Side panels are 400px wide and never closer than 24px to the far edge. Top and bottom panels span the width and stop at 85% of the viewport height.

## Anatomy

| Part        | Value                                                     | Purpose                     |
| ----------- | --------------------------------------------------------- | --------------------------- |
| Overlay     | `bg-neutral-950/70`, `backdrop-blur-[6px]`                | Dims and blurs the page.    |
| Panel       | `bg-card`, `gap-6`, `shadow-xl`, `ring-1 ring-border`     | Holds the content.          |
| Close       | Ghost icon Button, 24px X, 12px from the top and end      | Dismisses.                  |
| Header      | `px-4 pt-6`, `md:px-6`, `pe-12` to clear the close button | Title and description.      |
| Title       | `text-lg font-medium text-foreground`                     | Names the sheet.            |
| Description | `text-sm text-muted-foreground`                           | Explains the panel.         |
| Footer      | `mt-auto`, `p-4`, `md:px-6`, 1px top hairline, `gap-3`    | Actions, pinned to the end. |

## States

| State   | Treatment                                                                      |
| ------- | ------------------------------------------------------------------------------ |
| Opening | Panel slides in from its edge and the overlay fades in, 500ms, iOS-style ease. |
| Closing | The same transition in reverse.                                                |

## Required tokens

Sheet reads these CSS variables. The values are Gantry's theme.

```css
@theme inline {
    --color-card: var(--card);
    --color-card-foreground: var(--card-foreground);
    --color-foreground: var(--foreground);
    --color-muted-foreground: var(--muted-foreground);
    --color-border: var(--border);
}

:root {
    --foreground: #171717;
    --card: #fbfbfb;
    --card-foreground: var(--foreground);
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

| Topic     | shadcn                                     | Gantry                                                  |
| --------- | ------------------------------------------ | ------------------------------------------------------- |
| Overlay   | `bg-black/10`, light blur                  | `bg-neutral-950/70`, 6px blur, from Untitled            |
| Panel     | `bg-popover`, 75% wide up to 384px, border | `bg-card`, up to 400px, `shadow-xl`, from Untitled      |
| Spacing   | `gap-4`, `p-4` header and footer           | `gap-6`, 24px header and footer padding from 768px      |
| Footer    | Stacked buttons                            | Right-aligned row with a top hairline, from Untitled    |
| Title     | `text-base`                                | `text-lg`, from Untitled                                |
| Animation | 200ms ease-in-out                          | 500ms `cubic-bezier(0.32,0.72,0,1)`, as CSS transitions |
| Icons     | Lucide                                     | `@untitledui/icons`                                     |

The slide uses CSS transitions, not Motion. Base UI sets `data-starting-style` and `data-ending-style` and waits for the transition before unmounting, so CSS is the simpler fit.

## Rules

- Do give every sheet a `SheetTitle`.
- Do use a sheet for secondary tasks that keep the page in context. Use a Dialog for a decision.
- Do not open a sheet on page load.
- Do not stack sheets.

## Source

`components/ui/sheet.tsx`

```tsx
import { Dialog as SheetPrimitive } from "@base-ui/react/dialog";
import { XClose } from "@untitledui/icons";
import { cn } from "cn";
import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";

function Sheet({ ...props }: SheetPrimitive.Root.Props) {
    return <SheetPrimitive.Root data-slot="sheet" {...props} />;
}

function SheetTrigger({ ...props }: SheetPrimitive.Trigger.Props) {
    return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}

function SheetClose({ ...props }: SheetPrimitive.Close.Props) {
    return <SheetPrimitive.Close data-slot="sheet-close" {...props} />;
}

function SheetPortal({ ...props }: SheetPrimitive.Portal.Props) {
    return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />;
}

function SheetOverlay({ className, ...props }: SheetPrimitive.Backdrop.Props) {
    return (
        <SheetPrimitive.Backdrop
            data-slot="sheet-overlay"
            className={cn(
                "fixed inset-0 z-50 bg-neutral-950/70 backdrop-blur-[6px] transition-opacity duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] data-ending-style:opacity-0 data-starting-style:opacity-0",
                className,
            )}
            {...props}
        />
    );
}

function SheetContent({
    className,
    children,
    side = "right",
    showCloseButton = true,
    ...props
}: SheetPrimitive.Popup.Props & {
    side?: "top" | "right" | "bottom" | "left";
    showCloseButton?: boolean;
}) {
    return (
        <SheetPortal>
            <SheetOverlay />
            <SheetPrimitive.Popup
                data-slot="sheet-content"
                data-side={side}
                className={cn(
                    "fixed z-50 flex flex-col gap-6 overflow-y-auto bg-card text-sm text-card-foreground shadow-xl ring-1 ring-border transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] outline-none",
                    "data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:w-[calc(100%-1.5rem)] data-[side=right]:max-w-100 data-[side=right]:data-ending-style:translate-x-full data-[side=right]:data-starting-style:translate-x-full",
                    "data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:w-[calc(100%-1.5rem)] data-[side=left]:max-w-100 data-[side=left]:data-ending-style:-translate-x-full data-[side=left]:data-starting-style:-translate-x-full",
                    "data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:max-h-[85dvh] data-[side=top]:data-ending-style:-translate-y-full data-[side=top]:data-starting-style:-translate-y-full",
                    "data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:max-h-[85dvh] data-[side=bottom]:data-ending-style:translate-y-full data-[side=bottom]:data-starting-style:translate-y-full",
                    className,
                )}
                {...props}
            >
                {children}
                {showCloseButton && (
                    <SheetPrimitive.Close
                        data-slot="sheet-close"
                        className="absolute end-3 top-3 [&_svg:not([class*='size-'])]:size-6"
                        render={<Button variant="ghost" size="icon" />}
                    >
                        <XClose />
                        <span className="sr-only">Close</span>
                    </SheetPrimitive.Close>
                )}
            </SheetPrimitive.Popup>
        </SheetPortal>
    );
}

function SheetHeader({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="sheet-header"
            className={cn("flex flex-col gap-0.5 px-4 pe-12 pt-6 md:px-6 md:pe-12", className)}
            {...props}
        />
    );
}

function SheetFooter({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="sheet-footer"
            className={cn(
                "mt-auto flex flex-col-reverse gap-3 p-4 shadow-[inset_0_1px_0_0_var(--border)] sm:flex-row sm:justify-end md:px-6",
                className,
            )}
            {...props}
        />
    );
}

function SheetTitle({ className, ...props }: SheetPrimitive.Title.Props) {
    return (
        <SheetPrimitive.Title
            data-slot="sheet-title"
            className={cn("text-lg font-medium text-foreground", className)}
            {...props}
        />
    );
}

function SheetDescription({ className, ...props }: SheetPrimitive.Description.Props) {
    return (
        <SheetPrimitive.Description
            data-slot="sheet-description"
            className={cn("text-sm text-muted-foreground", className)}
            {...props}
        />
    );
}

export {
    Sheet,
    SheetTrigger,
    SheetClose,
    SheetContent,
    SheetHeader,
    SheetFooter,
    SheetTitle,
    SheetDescription,
};
```

## Links

- Interactive page: `/components/sheet`
- Base UI Dialog: https://base-ui.com/react/components/dialog
- shadcn Sheet: https://ui.shadcn.com/docs/components/base/sheet
