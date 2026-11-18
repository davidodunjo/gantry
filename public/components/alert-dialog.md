---
title: Alert Dialog
description: Interrupts to confirm an action that cannot be undone. A shadcn-compatible Alert Dialog with the Untitled UI look.
base: base
component: true
---

# Alert Dialog

Interrupts to confirm an action that cannot be undone. Gantry's Alert Dialog keeps shadcn's twelve exports, built on Base UI, and shares Dialog's overlay and card. It adds Untitled UI's featured icon on faint rings and both of Untitled's modal layouts: centered at `default`, side by side at `md`.

## Quick reference

```tsx
import { Trash01 } from "@untitledui/icons";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogMedia,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

<AlertDialog>
    <AlertDialogTrigger render={<Button variant="outline" />}>Delete project</AlertDialogTrigger>
    <AlertDialogContent>
        <AlertDialogHeader>
            <AlertDialogMedia>
                <Trash01 />
            </AlertDialogMedia>
            <AlertDialogTitle>Delete project</AlertDialogTitle>
            <AlertDialogDescription>This deletes the project for good.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
        </AlertDialogFooter>
    </AlertDialogContent>
</AlertDialog>;
```

- The dialog stays closed until the trigger is clicked.
- It has `role="alertdialog"`, has no close button and ignores outside clicks. Escape and Cancel close it.
- Focus moves to Cancel on open.
- `AlertDialogAction` does not close the dialog. Close it from your handler, or wrap the action in `AlertDialogPrimitive.Close`.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/alert-dialog
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/alert-dialog.json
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

3. Add [Button](/components/button.md) if you have not.

4. Save the source in the [Source](#source) section as `components/ui/alert-dialog.tsx`.

5. Update the import paths to match your project.

## Usage

### Side by side

```tsx
<AlertDialogContent size="md">...</AlertDialogContent>
```

### Without media

```tsx
<AlertDialogHeader>
    <AlertDialogTitle>Leave without saving?</AlertDialogTitle>
    <AlertDialogDescription>Your changes will be lost.</AlertDialogDescription>
</AlertDialogHeader>
```

### Controlled

```tsx
const [open, setOpen] = useState(false);

<AlertDialog open={open} onOpenChange={setOpen}>
    ...
    <AlertDialogAction variant="destructive" onClick={() => remove().then(() => setOpen(false))}>
        Delete
    </AlertDialogAction>
</AlertDialog>;
```

## API reference

### AlertDialog

Accepts every prop of Base UI's `AlertDialog.Root`.

| Prop           | Type                      | Default | Description                             |
| -------------- | ------------------------- | ------- | --------------------------------------- |
| `open`         | `boolean`                 | none    | Controlled open state.                  |
| `defaultOpen`  | `boolean`                 | `false` | Initial uncontrolled state.             |
| `onOpenChange` | `(open, details) => void` | none    | Called when the dialog opens or closes. |

### AlertDialogTrigger

Accepts every prop of Base UI's `AlertDialog.Trigger`. Use `render` to make a Button the element.

### AlertDialogContent

Accepts every prop of Base UI's `AlertDialog.Popup`.

| Prop        | Type                | Default     | Description                                |
| ----------- | ------------------- | ----------- | ------------------------------------------ |
| `size`      | `"default" \| "md"` | `"default"` | Width and layout.                          |
| `className` | `string`            | none        | Merged last, so its classes win conflicts. |

### AlertDialogAction

Accepts every prop of [Button](/components/button.md).

### AlertDialogCancel

Accepts every prop of Base UI's `AlertDialog.Close`, plus Button's `variant` (default `"outline"`) and `size` (default `"default"`).

### AlertDialogHeader, AlertDialogFooter, AlertDialogMedia, AlertDialogTitle, AlertDialogDescription, AlertDialogOverlay, AlertDialogPortal

The first three accept every native `<div>` attribute. `AlertDialogTitle` and `AlertDialogDescription` name and describe the dialog for screen readers. `AlertDialogOverlay` and `AlertDialogPortal` are rendered by `AlertDialogContent`.

### Attributes

| Attribute                          | Set on         | Effect                             |
| ---------------------------------- | -------------- | ---------------------------------- |
| `data-slot="alert-dialog-content"` | Popup          | Set automatically.                 |
| `data-size`                        | Popup          | Drives the layout.                 |
| `role="alertdialog"`               | Popup          | Set by Base UI.                    |
| `data-open`, `data-closed`         | Popup, overlay | Run the enter and exit animations. |

## Variants

Alert Dialog has no variants. Use `variant="destructive"` on `AlertDialogAction` for a destructive action.

## Sizes

From Untitled's two modal layouts.

| Size      | Width | Layout                                                                 |
| --------- | ----- | ---------------------------------------------------------------------- |
| `default` | 400px | Media, title and text centered. Equal-width buttons from 640px.        |
| `md`      | 544px | Media beside the text, left-aligned. Buttons right-aligned from 640px. |

Both use 24px padding and a 16px radius. Below 640px, `md` stacks like `default`.

## Anatomy

| Part        | Value                                                         | Purpose                  |
| ----------- | ------------------------------------------------------------- | ------------------------ |
| Overlay     | `bg-neutral-950/70`, `backdrop-blur-[6px]`                    | Dims and blurs the page. |
| Card        | `rounded-2xl bg-card p-6 gap-5 shadow-xl`, `overflow-hidden`  | Holds the content.       |
| Media       | 48px skeuomorphic card, 24px icon, rings fading out behind it | Shows what is at stake.  |
| Title       | `text-base font-medium text-foreground`                       | Names the action.        |
| Description | `text-sm text-muted-foreground`                               | States the consequence.  |
| Footer      | `mt-3`, `gap-3`                                               | Cancel and confirm.      |

## States

| State   | Treatment                                                         |
| ------- | ----------------------------------------------------------------- |
| Opening | Overlay fades in. Card fades and scales from 95%, 300ms ease-out. |
| Closing | Both fade out, card scales to 95%, 200ms ease-in.                 |

## Required tokens

Alert Dialog reads these CSS variables. The values are Gantry's theme.

```css
@theme inline {
    --color-card: var(--card);
    --color-card-foreground: var(--card-foreground);
    --color-foreground: var(--foreground);
    --color-muted-foreground: var(--muted-foreground);
    --color-border: var(--border);
    --color-input: var(--input);
    --shadow-skeuomorphic: inset 0 -2px 0 rgb(0 0 0 / 0.05), 0 1px 2px rgb(0 0 0 / 0.05);
}

:root {
    --foreground: #171717;
    --card: #fbfbfb;
    --card-foreground: var(--foreground);
    --muted-foreground: #171717b0;
    --border: #1717171f;
    --input: color-mix(in srgb, var(--foreground) 18%, transparent);
}

.dark {
    --foreground: #ececec;
    --card: #1a1a1a;
    --muted-foreground: #ecececa8;
}
```

## Differences from shadcn

| Topic   | shadcn                                             | Gantry                                                     |
| ------- | -------------------------------------------------- | ---------------------------------------------------------- |
| Overlay | `bg-black/10`, light blur                          | `bg-neutral-950/70`, 6px blur, as Dialog                   |
| Card    | 384px, `rounded-xl`, `p-4`, ring                   | 400px, `rounded-2xl`, `p-6`, `shadow-xl`, as Dialog        |
| Sizes   | `sm` (compact, centered), `default` (left-aligned) | `default` (centered, 400px), `md` (side by side, 544px)    |
| Footer  | Muted band with a border                           | No band. Equal buttons at `default`, right-aligned at `md` |
| Media   | 40px muted square                                  | 48px skeuomorphic featured icon with rings, from Untitled  |

## Rules

- Do name the action in the title and the confirm button.
- Do say what is lost in the description.
- Do put Cancel first, so it gets focus.
- Do not use an alert dialog for information. Use a Dialog.

## Source

`components/ui/alert-dialog.tsx`

```tsx
import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import { cn } from "cn";
import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";

function AlertDialog({ ...props }: AlertDialogPrimitive.Root.Props) {
    return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />;
}

function AlertDialogTrigger({ ...props }: AlertDialogPrimitive.Trigger.Props) {
    return <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />;
}

function AlertDialogPortal({ ...props }: AlertDialogPrimitive.Portal.Props) {
    return <AlertDialogPrimitive.Portal data-slot="alert-dialog-portal" {...props} />;
}

function AlertDialogOverlay({ className, ...props }: AlertDialogPrimitive.Backdrop.Props) {
    return (
        <AlertDialogPrimitive.Backdrop
            data-slot="alert-dialog-overlay"
            className={cn(
                "fixed inset-0 isolate z-50 bg-scrim backdrop-blur-[6px] data-open:animate-in data-open:duration-slow data-open:ease-standard data-open:fade-in-0 data-closed:animate-out data-closed:duration-base data-closed:ease-leave data-closed:fade-out-0",
                className,
            )}
            {...props}
        />
    );
}

function AlertDialogContent({
    className,
    size = "default",
    ...props
}: AlertDialogPrimitive.Popup.Props & { size?: "default" | "md" }) {
    return (
        <AlertDialogPortal>
            <AlertDialogOverlay />
            <AlertDialogPrimitive.Popup
                data-slot="alert-dialog-content"
                data-size={size}
                className={cn(
                    "group/alert-dialog-content fixed top-1/2 left-1/2 isolate z-50 grid max-h-[calc(100dvh-4rem)] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-5 overflow-hidden rounded-2xl bg-card p-6 text-sm text-card-foreground shadow-xl outline-none data-[size=default]:max-w-100 data-[size=md]:max-w-136 data-open:animate-in data-open:duration-slow data-open:ease-standard data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:duration-base data-closed:ease-leave data-closed:fade-out-0 data-closed:zoom-out-95",
                    className,
                )}
                {...props}
            />
        </AlertDialogPortal>
    );
}

function AlertDialogHeader({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="alert-dialog-header"
            className={cn(
                "grid grid-rows-[auto_1fr] place-items-center gap-0.5 text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] sm:group-data-[size=md]/alert-dialog-content:place-items-start sm:group-data-[size=md]/alert-dialog-content:gap-x-4 sm:group-data-[size=md]/alert-dialog-content:text-start sm:group-data-[size=md]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-cols-[auto_1fr] sm:group-data-[size=md]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]",
                className,
            )}
            {...props}
        />
    );
}

function AlertDialogFooter({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="alert-dialog-footer"
            className={cn(
                "mt-3 flex flex-col-reverse gap-3 sm:flex-row sm:group-data-[size=default]/alert-dialog-content:*:flex-1 sm:group-data-[size=md]/alert-dialog-content:justify-end",
                className,
            )}
            {...props}
        />
    );
}

function AlertDialogMedia({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="alert-dialog-media"
            className={cn(
                "relative mb-4 flex size-12 shrink-0 items-center justify-center rounded-[10px] bg-card text-foreground/55 shadow-skeuomorphic ring-1 ring-input ring-inset before:pointer-events-none before:absolute before:top-1/2 before:left-1/2 before:-z-10 before:size-60 before:-translate-1/2 before:rounded-full before:bg-[repeating-radial-gradient(circle,transparent_0_23px,var(--border)_23px_24px)] before:mask-[radial-gradient(circle,black_20%,transparent_70%)] sm:group-data-[size=md]/alert-dialog-content:row-span-2 sm:group-data-[size=md]/alert-dialog-content:mb-0 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-6",
                className,
            )}
            {...props}
        />
    );
}

function AlertDialogTitle({ className, ...props }: AlertDialogPrimitive.Title.Props) {
    return (
        <AlertDialogPrimitive.Title
            data-slot="alert-dialog-title"
            className={cn(
                "text-base font-medium text-foreground sm:group-data-[size=md]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2",
                className,
            )}
            {...props}
        />
    );
}

function AlertDialogDescription({ className, ...props }: AlertDialogPrimitive.Description.Props) {
    return (
        <AlertDialogPrimitive.Description
            data-slot="alert-dialog-description"
            className={cn(
                "text-sm text-balance text-muted-foreground sm:group-data-[size=md]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2 md:text-pretty *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
                className,
            )}
            {...props}
        />
    );
}

function AlertDialogAction({ className, ...props }: ComponentProps<typeof Button>) {
    return <Button data-slot="alert-dialog-action" className={className} {...props} />;
}

function AlertDialogCancel({
    className,
    variant = "outline",
    size = "default",
    ...props
}: AlertDialogPrimitive.Close.Props & Pick<ComponentProps<typeof Button>, "variant" | "size">) {
    return (
        <AlertDialogPrimitive.Close
            data-slot="alert-dialog-cancel"
            className={className}
            render={<Button variant={variant} size={size} />}
            {...props}
        />
    );
}

export {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogMedia,
    AlertDialogOverlay,
    AlertDialogPortal,
    AlertDialogTitle,
    AlertDialogTrigger,
};
```

## Links

- Interactive page: `/components/alert-dialog`
- Base UI Alert Dialog: https://base-ui.com/react/components/alert-dialog
- shadcn Alert Dialog: https://ui.shadcn.com/docs/components/base/alert-dialog
