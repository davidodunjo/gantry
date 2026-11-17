---
title: Toast
description: Shows a brief message that stacks and slips away. A shadcn-compatible Toast with the Untitled UI look.
base: base
component: true
---

# Toast

Shows a brief message that stacks and slips away. Gantry's Toast keeps shadcn's Base UI toast, its exports and its stacking, and dresses each toast as Gantry's Alert: a soft card with a floating shadow, a ringed icon and a close button in the corner.

## Quick reference

Mount `Toaster` once, near the root of the app.

```tsx
import { Toaster } from "@/components/ui/toast";

<App />
<Toaster />
```

Then call `toast.add` from anywhere.

```tsx
import { toast } from "@/components/ui/toast";

toast.add({ title: "Changes saved", description: "Your profile is up to date.", type: "success" });
```

- Toasts stack at the bottom right, and at the bottom centre below 640px.
- Three show at once. Older ones fade out, as Base UI's default `limit`.
- Each closes after 5 seconds unless it is hovered or focused. Hovering the stack spreads it out.
- Swipe down or right to dismiss. F6 moves focus into the stack.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/toast
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/toast.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add @base-ui/react cn @untitledui/icons
```

2. Add Gantry's Button and Spinner, which the action, close button and loading icon render.

3. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

4. Save the source in the [Source](#source) section as `components/ui/toast.tsx`.

5. Render `<Toaster />` once in your root layout.

6. Update the import paths to match your project.

## Usage

### Types

`type` picks the icon. `success`, `info`, `warning` and `loading` use the neutral icon colour, and `error` turns it destructive. Any other value, or none, shows no icon.

```tsx
toast.add({ title: "Upload failed", description: "The file is over 10 MB.", type: "error" });
```

### With an action

`actionProps` renders a link-style button under the description. Close the toast from its handler.

```tsx
const id = toast.add({
    title: "Message archived",
    description: "It moved to your archive.",
    actionProps: {
        children: "Undo",
        onClick: () => toast.close(id),
    },
});
```

### Track a promise

```tsx
toast.promise(saveDraft(), {
    loading: { title: "Saving draft" },
    success: { title: "Draft saved" },
    error: { title: "Could not save the draft" },
});
```

### Update or close

```tsx
const id = toast.add({ title: "Uploading report.pdf", type: "loading", timeout: 0 });
toast.update(id, { title: "Report uploaded", type: "success", timeout: 5000 });
toast.close(id);
```

### Inside React

`useToastManager` reads the stack and manager from the nearest `Toaster`, for a custom list.

```tsx
const { toasts, add, close } = useToastManager();
```

### A separate manager

```tsx
const uploads = createToastManager();

<Toaster toastManager={uploads} limit={1} />;
uploads.add({ title: "Uploading" });
```

## API reference

### Toaster

The provider, portal, viewport and list in one. Accepts every `ToastProvider` prop.

| Prop           | Type           | Default            | Description                                       |
| -------------- | -------------- | ------------------ | ------------------------------------------------- |
| `toastManager` | `ToastManager` | the `toast` export | The manager whose toasts it shows.                |
| `timeout`      | `number`       | `5000`             | Milliseconds before a toast closes. `0` keeps it. |
| `limit`        | `number`       | `3`                | Toasts shown at once.                             |
| `children`     | `ReactNode`    | none               | Rendered inside the provider.                     |

### toast.add options

| Option        | Type                       | Default    | Description                                                       |
| ------------- | -------------------------- | ---------- | ----------------------------------------------------------------- |
| `title`       | `ReactNode`                | none       | The first line.                                                   |
| `description` | `ReactNode`                | none       | The softer line below, `text-foreground/80`.                      |
| `type`        | `string`                   | none       | `success`, `info`, `warning`, `error` or `loading` picks an icon. |
| `timeout`     | `number`                   | provider's | Milliseconds before it closes. `0` keeps it.                      |
| `priority`    | `"low" \| "high"`          | `"low"`    | `high` announces it at once, assertively.                         |
| `actionProps` | `ComponentProps<"button">` | none       | Renders the action button.                                        |
| `onClose`     | `() => void`               | none       | Called when it starts closing.                                    |
| `onRemove`    | `() => void`               | none       | Called once it has left the DOM.                                  |
| `id`          | `string`                   | generated  | A fixed id, to update the same toast.                             |
| `data`        | `object`                   | none       | Custom data for a custom list.                                    |

`toast.add` returns the id. The manager also has `close(id?)`, `update(id, options)` and `promise(promise, options)`.

### Toast, ToastContent, ToastTitle, ToastDescription, ToastAction, ToastClose

Base UI's `Toast.Root`, `Content`, `Title`, `Description`, `Action` and `Close`, with Gantry's classes. Use them with `useToastManager` to build a custom list. `ToastAction` renders a Gantry `link` Button in `text-foreground` and `ToastClose` a ghost `icon` Button, 8px from the top-right corner, with `aria-label="Close toast"`.

### ToastProvider, ToastPortal, ToastViewport

Base UI's `Toast.Provider`, `Portal` and `Viewport`. The viewport is fixed 16px from the bottom, 24px from the corner from 640px, and at most 384px wide.

### Attributes

| Attribute                                  | Set on        | Effect                                                    |
| ------------------------------------------ | ------------- | --------------------------------------------------------- |
| `data-slot="toast"`                        | Root          | Set automatically.                                        |
| `data-expanded`                            | Root, content | Present while the stack is hovered or focused.            |
| `data-behind`                              | Content       | Present on toasts behind the front one. Hides their text. |
| `data-limited`                             | Root          | Present on toasts past the limit. Fades them out.         |
| `data-starting-style`, `data-ending-style` | Root          | Entry and exit, which CSS animates.                       |
| `data-swipe-direction`                     | Root          | The direction of a dismissing swipe.                      |
| `data-type`                                | Root, icon    | The toast's `type`.                                       |
| `data-slot="toast-content"`                | Content       | Set automatically.                                        |
| `data-slot="toast-icon"`                   | Icon          | Set automatically.                                        |
| `data-slot="toast-title"`                  | Title         | Set automatically.                                        |
| `data-slot="toast-description"`            | Description   | Set automatically.                                        |
| `data-slot="toast-action"`                 | Action        | Set automatically.                                        |
| `data-slot="toast-close"`                  | Close         | Set automatically.                                        |
| `data-slot="toast-viewport"`               | Viewport      | Set automatically.                                        |

## Variants

Toast has no `variant` prop. `type` sets the icon:

| Type      | Icon            | Colour               |
| --------- | --------------- | -------------------- |
| none      | none            | none                 |
| `success` | `CheckCircle`   | `text-foreground/55` |
| `info`    | `InfoCircle`    | `text-foreground/55` |
| `warning` | `AlertTriangle` | `text-foreground/55` |
| `error`   | `AlertCircle`   | `text-destructive`   |
| `loading` | Spinner         | `text-foreground/55` |

Every icon but the spinner takes Alert's two concentric rings.

## Sizes

Toast has one size: 16px padding, 16px between icon and text, 12px corners, 14px text, a 20px icon, and an 8px gap above the action.

## Anatomy

```text
Toaster
└── ToastProvider
    └── ToastPortal
        └── ToastViewport
            └── Toast (one per toast)
                └── ToastContent
                    ├── icon (from type)
                    ├── text
                    │   ├── ToastTitle
                    │   ├── ToastDescription
                    │   └── ToastAction (when actionProps is set)
                    └── ToastClose
```

## States

| State    | Look                                                                            |
| -------- | ------------------------------------------------------------------------------- |
| Enter    | Slides up from below over 500ms on `cubic-bezier(0.22, 1, 0.36, 1)`.            |
| Stacked  | Each toast behind the front one rises 12px and shrinks 10%, and its text fades. |
| Expanded | Hovering or focusing the stack spreads it out with 12px gaps.                   |
| Swipe    | Follows the pointer, then leaves in the swipe's direction.                      |
| Exit     | Slides back down over 500ms.                                                    |
| Focus    | 2px `outline-ring`, offset 2px, on the toast and on each button.                |

Base UI animates toasts through CSS: it writes the stack index, offsets and swipe distance to CSS variables and waits for CSS transitions to finish before removing a toast. Motion cannot drive them, so Toast uses CSS transitions, as Sheet and Drawer do.

## Required tokens

```css
@theme inline {
    --color-foreground: var(--foreground);
    --color-muted-foreground: var(--muted-foreground);
    --color-card: var(--card);
    --color-card-foreground: var(--card-foreground);
    --color-border: var(--border);
    --color-ring: var(--ring);
    --color-destructive: var(--destructive);
}

:root {
    --foreground: #171717;
    --muted-foreground: #171717b0;
    --card: #fbfbfb;
    --card-foreground: var(--foreground);
    --border: #1717171f;
    --ring: var(--muted-foreground);
    --destructive: oklch(0.577 0.245 27.325);
}

.dark {
    --foreground: #ececec;
    --muted-foreground: #ecececa8;
    --card: #1a1a1a;
    --border: #ececec24;
    --destructive: oklch(0.704 0.191 22.216);
}
```

## Differences from shadcn

| Topic    | shadcn                                     | Gantry                                                                   |
| -------- | ------------------------------------------ | ------------------------------------------------------------------------ |
| Surface  | Bordered popover, 16px corners             | Inset ring on `bg-card`, 12px corners, `shadow-lg`                       |
| Icon     | Plain 16px, coloured only for errors       | 20px with Alert's rings, coloured only for errors                        |
| Layout   | Action beside the text, centred            | Action under the description, top-aligned, as Untitled's floating alerts |
| Buttons  | Outline `sm` action, ghost `icon-sm` close | Link action, 36px ghost close in the corner, as Untitled's notifications |
| Loading  | A spinning loader icon                     | Gantry's Spinner                                                         |
| Viewport | 16px from the corner                       | 16px on phones, 24px from 640px                                          |
| Focus    | 3px translucent ring                       | 2px `outline-ring`, offset 2px                                           |
| Icons    | `lucide-react`                             | `@untitledui/icons`                                                      |

## Rules

- Do mount one `Toaster` for each manager, near the root.
- Do keep titles to a few words and descriptions to one line.
- Do close the toast in an action's `onClick` when the action finishes the job.
- Do use `priority: "high"` only for messages that must interrupt a screen reader.
- Do not show a toast on page load. Toasts answer something the user did.
- Do not put more than one action in a toast.
- Do not import icons from `lucide-react`.

## Source

`components/ui/toast.tsx`

```tsx
import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import { AlertCircle, AlertTriangle, CheckCircle, InfoCircle, XClose } from "@untitledui/icons";
import { cn } from "cn";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

const toast = ToastPrimitive.createToastManager();

function ToastProvider({ ...props }: ToastPrimitive.Provider.Props) {
    return <ToastPrimitive.Provider {...props} />;
}

function ToastPortal({ ...props }: ToastPrimitive.Portal.Props) {
    return <ToastPrimitive.Portal data-slot="toast-portal" {...props} />;
}

function ToastViewport({ className, ...props }: ToastPrimitive.Viewport.Props) {
    return (
        <ToastPrimitive.Viewport
            data-slot="toast-viewport"
            className={cn(
                "pointer-events-none fixed inset-x-4 bottom-4 z-50 mx-auto w-auto max-w-sm outline-none sm:right-6 sm:bottom-6 sm:left-auto sm:mx-0 sm:w-full",
                className,
            )}
            {...props}
        />
    );
}

function Toast({ className, ...props }: ToastPrimitive.Root.Props) {
    return (
        <ToastPrimitive.Root
            data-slot="toast"
            className={cn(
                "group/toast pointer-events-auto absolute right-0 bottom-0 z-[calc(1000-var(--toast-index))] w-full origin-bottom rounded-xl bg-card text-sm text-card-foreground shadow-lg ring-1 ring-border will-change-transform select-none ring-inset focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                "[--gap:0.75rem] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))]",
                "h-(--height) [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] [transition:transform_500ms_cubic-bezier(0.22,1,0.36,1),opacity_500ms,height_150ms]",
                "after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-['']",
                "data-expanded:h-(--toast-height) data-expanded:[transform:translateX(var(--toast-swipe-movement-x))_translateY(var(--offset-y))]",
                "data-limited:opacity-0 data-starting-style:[transform:translateY(150%)]",
                "[&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)]",
                "data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))]",
                "data-ending-style:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))]",
                "data-ending-style:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))]",
                "data-ending-style:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))]",
                "data-expanded:data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))]",
                "data-expanded:data-ending-style:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))]",
                "data-expanded:data-ending-style:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))]",
                "data-expanded:data-ending-style:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))]",
                className,
            )}
            {...props}
        />
    );
}

function ToastContent({ className, ...props }: ToastPrimitive.Content.Props) {
    return (
        <ToastPrimitive.Content
            data-slot="toast-content"
            className={cn(
                "flex h-full items-start gap-4 overflow-hidden p-4 transition-opacity duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] data-behind:opacity-0 data-expanded:opacity-100",
                className,
            )}
            {...props}
        />
    );
}

function ToastTitle({ className, ...props }: ToastPrimitive.Title.Props) {
    return (
        <ToastPrimitive.Title
            data-slot="toast-title"
            className={cn("text-sm font-medium text-foreground", className)}
            {...props}
        />
    );
}

function ToastDescription({ className, ...props }: ToastPrimitive.Description.Props) {
    return (
        <ToastPrimitive.Description
            data-slot="toast-description"
            className={cn("text-sm text-foreground/80", className)}
            {...props}
        />
    );
}

function ToastAction({
    className,
    render = <Button variant="link" />,
    ...props
}: ToastPrimitive.Action.Props) {
    return (
        <ToastPrimitive.Action
            data-slot="toast-action"
            render={render}
            className={cn("shrink-0 text-foreground hover:text-foreground/80", className)}
            {...props}
        />
    );
}

function ToastClose({
    className,
    children,
    render = <Button variant="ghost" size="icon" />,
    ...props
}: ToastPrimitive.Close.Props) {
    return (
        <ToastPrimitive.Close
            data-slot="toast-close"
            aria-label="Close toast"
            render={render}
            className={cn("absolute end-2 top-2", className)}
            {...props}
        >
            {children ?? <XClose aria-hidden="true" />}
        </ToastPrimitive.Close>
    );
}

const toastIcons: Record<string, ReactNode> = {
    success: <CheckCircle />,
    info: <InfoCircle />,
    warning: <AlertTriangle />,
    error: <AlertCircle />,
    loading: <Spinner aria-hidden="true" className="size-5 text-foreground/55" />,
};

function ToastList() {
    const { toasts } = ToastPrimitive.useToastManager();

    return toasts.map((toastItem) => (
        <Toast key={toastItem.id} toast={toastItem}>
            <ToastContent>
                {toastItem.type && toastIcons[toastItem.type] && (
                    <span
                        data-slot="toast-icon"
                        data-type={toastItem.type}
                        aria-hidden="true"
                        className="mt-px flex size-5 shrink-0 text-foreground/55 data-[type=error]:text-destructive [&>svg]:pointer-events-none [&>svg:not([data-slot=spinner])]:size-5 [&>svg:not([data-slot=spinner])]:rounded-full [&>svg:not([data-slot=spinner])]:shadow-[0_0_0_2px_var(--card),0_0_0_4px_color-mix(in_srgb,currentColor_30%,transparent),0_0_0_7px_var(--card),0_0_0_9px_color-mix(in_srgb,currentColor_10%,transparent)]"
                    >
                        {toastIcons[toastItem.type]}
                    </span>
                )}
                <div className="flex min-w-0 flex-1 flex-col items-start gap-1 pe-8">
                    <ToastTitle />
                    <ToastDescription />
                    <ToastAction className="mt-2" />
                </div>
                <ToastClose />
            </ToastContent>
        </Toast>
    ));
}

function Toaster({ children, toastManager = toast, ...props }: ToastPrimitive.Provider.Props) {
    return (
        <ToastProvider toastManager={toastManager} {...props}>
            {children}
            <ToastPortal>
                <ToastViewport>
                    <ToastList />
                </ToastViewport>
            </ToastPortal>
        </ToastProvider>
    );
}

const createToastManager = ToastPrimitive.createToastManager;
const useToastManager = ToastPrimitive.useToastManager;

export {
    Toaster,
    Toast,
    ToastAction,
    ToastClose,
    ToastContent,
    ToastDescription,
    ToastPortal,
    ToastProvider,
    ToastTitle,
    ToastViewport,
    createToastManager,
    toast,
    useToastManager,
};
```

## Links

- Interactive page: `/components/toast`
- Base UI Toast: https://base-ui.com/react/components/toast
- shadcn Toast: https://ui.shadcn.com/docs/components/base/toast
