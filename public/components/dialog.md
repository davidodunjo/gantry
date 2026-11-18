---
title: Dialog
description: Asks for a decision in a window over the page. A shadcn-compatible Dialog with the Untitled UI look.
base: base
component: true
---

# Dialog

Asks for a decision in a window over the page. Gantry's Dialog keeps shadcn's ten exports, built on Base UI, and applies Untitled UI's modal: a blurred overlay, a 16px-radius card with `shadow-xl`, and full-width footer buttons in a monochrome theme.

## Quick reference

```tsx
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

<Dialog>
    <DialogTrigger render={<Button variant="outline" />}>Delete project</DialogTrigger>
    <DialogContent>
        <DialogHeader>
            <DialogTitle>Delete project</DialogTitle>
            <DialogDescription>This deletes the project and its files.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
            <Button variant="destructive">Delete</Button>
        </DialogFooter>
    </DialogContent>
</Dialog>;
```

- The dialog stays closed until the trigger is clicked.
- `DialogContent` renders the portal, overlay and close button.
- Focus moves into the dialog on open and returns to the trigger on close.
- Footer buttons share the width equally from 640px up and stack below that, with the primary action on top.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/dialog
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/dialog.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add @base-ui/react @untitledui/icons cn tw-animate-css
```

2. Add `@import "tw-animate-css";` and the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Add [Button](/components/button.md) if you have not.

4. Save the source in the [Source](#source) section as `components/ui/dialog.tsx`.

5. Update the import paths to match your project.

## Usage

### Form

```tsx
<DialogContent>
    <DialogHeader>
        <DialogTitle>Edit profile</DialogTitle>
        <DialogDescription>Update how your name and email appear.</DialogDescription>
    </DialogHeader>
    <div className="grid gap-4">
        <div className="grid gap-1.5">
            <Label htmlFor="name">Name</Label>
            <Input id="name" defaultValue="Olivia Rhye" />
        </div>
    </div>
    <DialogFooter>
        <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
        <Button>Save changes</Button>
    </DialogFooter>
</DialogContent>
```

### No close button

```tsx
<DialogContent showCloseButton={false}>...</DialogContent>
```

### Footer close button

`showCloseButton` on `DialogFooter` adds an outline Close button before the children.

```tsx
<DialogFooter showCloseButton>
    <Button>Save</Button>
</DialogFooter>
```

### Controlled

```tsx
const [open, setOpen] = useState(false);

<Dialog open={open} onOpenChange={setOpen}>
    ...
</Dialog>;
```

### Wider

```tsx
<DialogContent className="max-w-xl">...</DialogContent>
```

## API reference

### Dialog

Accepts every prop of Base UI's `Dialog.Root`.

| Prop                      | Type                      | Default | Description                                |
| ------------------------- | ------------------------- | ------- | ------------------------------------------ |
| `open`                    | `boolean`                 | none    | Controlled open state.                     |
| `defaultOpen`             | `boolean`                 | `false` | Initial uncontrolled state.                |
| `onOpenChange`            | `(open, details) => void` | none    | Called when the dialog opens or closes.    |
| `modal`                   | `boolean \| "trap-focus"` | `true`  | Locks scroll and outside interaction.      |
| `disablePointerDismissal` | `boolean`                 | `false` | Keeps the dialog open on an outside click. |

### DialogTrigger, DialogClose

Accept every prop of Base UI's `Dialog.Trigger` and `Dialog.Close`. Use `render` to make a Button the element.

### DialogContent

Accepts every prop of Base UI's `Dialog.Popup`.

| Prop              | Type      | Default | Description                                |
| ----------------- | --------- | ------- | ------------------------------------------ |
| `showCloseButton` | `boolean` | `true`  | Shows the X button in the top corner.      |
| `className`       | `string`  | none    | Merged last, so its classes win conflicts. |

### DialogFooter

Accepts every native `<div>` attribute, plus `showCloseButton` (default `false`).

### DialogHeader, DialogTitle, DialogDescription, DialogOverlay, DialogPortal

`DialogTitle` and `DialogDescription` name and describe the dialog for screen readers. `DialogOverlay` and `DialogPortal` are rendered by `DialogContent`, so use them only in a custom composition.

### Attributes

| Attribute                    | Set on         | Effect                             |
| ---------------------------- | -------------- | ---------------------------------- |
| `data-slot="dialog-content"` | Popup          | Set automatically.                 |
| `data-slot="dialog-overlay"` | Backdrop       | Set automatically.                 |
| `data-slot="dialog-close"`   | Close buttons  | Set automatically.                 |
| `data-open`, `data-closed`   | Popup, overlay | Run the enter and exit animations. |

## Variants

Dialog has no variants. Use a `destructive` Button in the footer for a destructive action.

## Sizes

Dialog has one size, from Untitled: 400px wide, 24px padding, 16px radius. It never comes closer than 16px to the viewport edge, and scrolls inside when taller than the viewport less 64px.

## Anatomy

| Part        | Value                                                              | Purpose                  |
| ----------- | ------------------------------------------------------------------ | ------------------------ |
| Overlay     | `bg-neutral-950/70`, `backdrop-blur-[6px]`                         | Dims and blurs the page. |
| Card        | `max-w-100`, `rounded-2xl`, `bg-card`, `p-6`, `gap-5`, `shadow-xl` | Holds the content.       |
| Close       | Ghost icon Button, 24px X, 12px from the top and end               | Dismisses.               |
| Title       | `text-base font-medium text-foreground`                            | Names the dialog.        |
| Description | `text-sm text-muted-foreground`                                    | Explains the decision.   |
| Footer      | `mt-3`, `gap-3`, equal-width buttons from 640px                    | Actions.                 |

## States

| State   | Treatment                                                         |
| ------- | ----------------------------------------------------------------- |
| Opening | Overlay fades in. Card fades and scales from 95%, 300ms ease-out. |
| Closing | Both fade out, card scales to 95%, 200ms ease-in.                 |

## Required tokens

Dialog reads these CSS variables. The values are Gantry's theme.

```css
@theme inline {
    --color-card: var(--card);
    --color-card-foreground: var(--card-foreground);
    --color-foreground: var(--foreground);
    --color-muted-foreground: var(--muted-foreground);
}

:root {
    --foreground: #171717;
    --card: #fbfbfb;
    --card-foreground: var(--foreground);
    --muted-foreground: #171717b0;
}

.dark {
    --foreground: #ececec;
    --card: #1a1a1a;
    --muted-foreground: #ecececa8;
}
```

## Differences from shadcn

| Topic     | shadcn                           | Gantry                                                  |
| --------- | -------------------------------- | ------------------------------------------------------- |
| Overlay   | `bg-black/10`, light blur        | `bg-neutral-950/70`, 6px blur, from Untitled            |
| Card      | 384px, `rounded-xl`, `p-4`, ring | 400px, `rounded-2xl`, `p-6`, `shadow-xl`, from Untitled |
| Footer    | Right-aligned, muted band        | Equal-width buttons, no band, from Untitled             |
| Close     | Small ghost icon                 | 36px ghost icon with a 24px X, from Untitled            |
| Animation | Zoom, 100ms                      | Fade and zoom, 300ms in, 200ms out, from Untitled       |
| Icons     | Lucide                           | `@untitledui/icons`                                     |

## Rules

- Do give every dialog a `DialogTitle`.
- Do put the safe action first in the footer, so it gets focus first.
- Do not open a dialog on page load.
- Do not stack dialogs.

## Source

`components/ui/dialog.tsx`

```tsx
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { XClose } from "@untitledui/icons";
import { cn } from "cn";
import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";

function Dialog({ ...props }: DialogPrimitive.Root.Props) {
    return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}

function DialogTrigger({ ...props }: DialogPrimitive.Trigger.Props) {
    return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

function DialogPortal({ ...props }: DialogPrimitive.Portal.Props) {
    return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
}

function DialogClose({ ...props }: DialogPrimitive.Close.Props) {
    return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

function DialogOverlay({ className, ...props }: DialogPrimitive.Backdrop.Props) {
    return (
        <DialogPrimitive.Backdrop
            data-slot="dialog-overlay"
            className={cn(
                "fixed inset-0 isolate z-50 bg-scrim backdrop-blur-[6px] data-open:animate-in data-open:duration-slow data-open:ease-standard data-open:fade-in-0 data-closed:animate-out data-closed:duration-base data-closed:ease-leave data-closed:fade-out-0",
                className,
            )}
            {...props}
        />
    );
}

function DialogContent({
    className,
    children,
    showCloseButton = true,
    ...props
}: DialogPrimitive.Popup.Props & { showCloseButton?: boolean }) {
    return (
        <DialogPortal>
            <DialogOverlay />
            <DialogPrimitive.Popup
                data-slot="dialog-content"
                className={cn(
                    "fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100dvh-4rem)] w-[calc(100%-2rem)] max-w-100 -translate-x-1/2 -translate-y-1/2 flex-col gap-5 overflow-y-auto rounded-2xl bg-card p-6 text-sm text-card-foreground shadow-xl outline-none data-open:animate-in data-open:duration-slow data-open:ease-standard data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:duration-base data-closed:ease-leave data-closed:fade-out-0 data-closed:zoom-out-95",
                    className,
                )}
                {...props}
            >
                {children}
                {showCloseButton && (
                    <DialogPrimitive.Close
                        data-slot="dialog-close"
                        className="absolute end-3 top-3 [&_svg:not([class*='size-'])]:size-6"
                        render={<Button variant="ghost" size="icon" />}
                    >
                        <XClose />
                        <span className="sr-only">Close</span>
                    </DialogPrimitive.Close>
                )}
            </DialogPrimitive.Popup>
        </DialogPortal>
    );
}

function DialogHeader({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="dialog-header"
            className={cn("flex flex-col gap-0.5 pe-8", className)}
            {...props}
        />
    );
}

function DialogFooter({
    className,
    showCloseButton = false,
    children,
    ...props
}: ComponentProps<"div"> & { showCloseButton?: boolean }) {
    return (
        <div
            data-slot="dialog-footer"
            className={cn("mt-3 flex flex-col-reverse gap-3 sm:flex-row sm:*:flex-1", className)}
            {...props}
        >
            {showCloseButton && (
                <DialogPrimitive.Close render={<Button variant="outline" size="md" />}>
                    Close
                </DialogPrimitive.Close>
            )}
            {children}
        </div>
    );
}

function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
    return (
        <DialogPrimitive.Title
            data-slot="dialog-title"
            className={cn("text-base font-medium text-foreground", className)}
            {...props}
        />
    );
}

function DialogDescription({ className, ...props }: DialogPrimitive.Description.Props) {
    return (
        <DialogPrimitive.Description
            data-slot="dialog-description"
            className={cn(
                "text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
                className,
            )}
            {...props}
        />
    );
}

export {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogOverlay,
    DialogPortal,
    DialogTitle,
    DialogTrigger,
};
```

## Links

- Interactive page: `/components/dialog`
- Base UI Dialog: https://base-ui.com/react/components/dialog
- shadcn Dialog: https://ui.shadcn.com/docs/components/base/dialog
