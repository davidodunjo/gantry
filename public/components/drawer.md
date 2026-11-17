---
title: Drawer
description: Slides a panel in that can be swiped away. A shadcn-compatible Drawer with the Untitled UI look.
base: base
component: true
---

# Drawer

Slides a panel in that can be swiped away. Gantry's Drawer keeps shadcn's parts on Base UI's Drawer, with Sheet's overlay and Untitled UI's slideout type and spacing.

## Quick reference

```tsx
import { Button } from "@/components/ui/button";
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from "@/components/ui/drawer";

<Drawer showSwipeHandle>
    <DrawerTrigger render={<Button variant="outline" />}>Open drawer</DrawerTrigger>
    <DrawerContent>
        <DrawerHeader>
            <DrawerTitle>Move goal</DrawerTitle>
            <DrawerDescription>Set your daily activity goal.</DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
            <DrawerClose render={<Button />}>Done</DrawerClose>
        </DrawerFooter>
    </DrawerContent>
</Drawer>;
```

- Stays closed until the trigger is pressed.
- `swipeDirection` sets the edge: `down` is a bottom drawer.
- Use `Sheet` when the panel should not swipe.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/drawer
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/drawer.json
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

3. Save the source in the [Source](#source) section as `components/ui/drawer.tsx`.

4. Update the import paths to match your project.

## Usage

### From the right

```tsx
<Drawer swipeDirection="right">...</Drawer>
```

### Snap points

```tsx
<Drawer snapPoints={[0.5, 1]}>...</Drawer>
```

## API reference

### Drawer

Accepts every prop of Base UI's `Drawer.Root`.

| Prop              | Type                                  | Default  | Description                      |
| ----------------- | ------------------------------------- | -------- | -------------------------------- |
| `swipeDirection`  | `"down" \| "up" \| "left" \| "right"` | `"down"` | Direction that dismisses it.     |
| `showSwipeHandle` | `boolean`                             | `false`  | Draws the grab handle.           |
| `modal`           | `boolean \| "trap-focus"`             | `true`   | Modal behaviour and the overlay. |
| `snapPoints`      | `DrawerSnapPoint[]`                   | none     | Heights it can rest at.          |

### DrawerContent

Accepts every prop of Base UI's `Drawer.Popup`. It renders the portal, overlay, viewport, handle and content.

### Other parts

`DrawerTrigger`, `DrawerClose`, `DrawerTitle`, `DrawerDescription`, `DrawerOverlay` and `DrawerPortal` accept the props of their Base UI parts. `DrawerHeader`, `DrawerFooter` and `DrawerSwipeHandle` accept native `<div>` attributes.

### Attributes

Each part sets `data-slot` to its kebab-case name, such as `drawer-popup`. The popup also sets `data-swipe-axis` to `x` or `y`.

## Variants

Drawer has no variants.

## Sizes

Bottom and top drawers fit their content, up to the screen height minus 96px. Side drawers are 400px wide, and leave 24px of screen on phones.

## Anatomy

```text
Drawer
├── DrawerTrigger
└── DrawerContent
    ├── DrawerHeader > DrawerTitle, DrawerDescription
    └── DrawerFooter > DrawerClose
```

## States

| State   | Treatment                                      |
| ------- | ---------------------------------------------- |
| Open    | Slides in over 450ms and the overlay fades in. |
| Swiping | Follows the finger with no transition.         |
| Closed  | Slides out, timed to how hard it was swiped.   |

## Required tokens

Drawer reads the same tokens as Sheet.

## Differences from shadcn

| Topic   | shadcn                | Gantry                           |
| ------- | --------------------- | -------------------------------- |
| Overlay | 10% black, light blur | Sheet's 70% overlay and 6px blur |
| Corners | 12px                  | 16px                             |
| Edges   | Border                | Ring and `shadow-xl`             |
| Width   | 75%, 384px            | Screen minus 24px, 400px         |

## Rules

- Do include a `DrawerTitle`.
- Do include a visible way to close, because not everyone can swipe.
- Do not add an open control to a playground.

## Source

`components/ui/drawer.tsx`

```tsx
import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer";
import { cn } from "cn";
import { type ComponentProps, createContext, useContext } from "react";

type DrawerContextProps = {
    hasSnapPoints: boolean;
    modal: DrawerPrimitive.Root.Props["modal"];
    showSwipeHandle: boolean;
    swipeDirection: NonNullable<DrawerPrimitive.Root.Props["swipeDirection"]>;
};

const DrawerContext = createContext<DrawerContextProps | null>(null);

function useDrawer() {
    const drawerContext = useContext(DrawerContext);

    if (!drawerContext) throw new Error("useDrawer must be used within a Drawer.");

    return drawerContext;
}

function Drawer({
    modal = true,
    showSwipeHandle = false,
    snapPoints,
    swipeDirection = "down",
    ...props
}: DrawerPrimitive.Root.Props & { showSwipeHandle?: boolean }) {
    const hasSnapPoints = snapPoints != null && snapPoints.length > 0;

    return (
        <DrawerContext.Provider value={{ hasSnapPoints, modal, showSwipeHandle, swipeDirection }}>
            <DrawerPrimitive.Root
                data-slot="drawer"
                modal={modal}
                snapPoints={snapPoints}
                swipeDirection={swipeDirection}
                {...props}
            />
        </DrawerContext.Provider>
    );
}

function DrawerTrigger({ ...props }: DrawerPrimitive.Trigger.Props) {
    return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />;
}

function DrawerPortal({ ...props }: DrawerPrimitive.Portal.Props) {
    return <DrawerPrimitive.Portal data-slot="drawer-portal" {...props} />;
}

function DrawerClose({ ...props }: DrawerPrimitive.Close.Props) {
    return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />;
}

function DrawerOverlay({ className, ...props }: DrawerPrimitive.Backdrop.Props) {
    return (
        <DrawerPrimitive.Backdrop
            data-slot="drawer-overlay"
            className={cn(
                "fixed inset-0 z-50 min-h-dvh bg-neutral-950/70 opacity-[max(var(--drawer-overlay-min-opacity,0),calc(1-var(--drawer-swipe-progress)))] backdrop-blur-[6px] transition-opacity duration-450 ease-[cubic-bezier(0.32,0.72,0,1)] select-none data-ending-style:pointer-events-none data-ending-style:opacity-0 data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-snap-points:[--drawer-overlay-min-opacity:0.5] data-starting-style:opacity-0 data-swiping:duration-0 supports-[-webkit-touch-callout:none]:absolute",
                className,
            )}
            {...props}
        />
    );
}

function DrawerSwipeHandle({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="drawer-swipe-handle"
            aria-hidden="true"
            className={cn(
                "relative z-10 flex shrink-0 cursor-grab transition-opacity duration-200 group-data-nested-drawer-open/drawer-popup:opacity-0 group-data-nested-drawer-swiping/drawer-popup:opacity-100 group-data-[swipe-axis=x]/drawer-popup:h-full group-data-[swipe-axis=x]/drawer-popup:w-3 group-data-[swipe-axis=x]/drawer-popup:items-center group-data-[swipe-axis=y]/drawer-popup:h-3 group-data-[swipe-axis=y]/drawer-popup:w-full group-data-[swipe-axis=y]/drawer-popup:justify-center group-data-[swipe-direction=down]/drawer-popup:items-end group-data-[swipe-direction=left]/drawer-popup:order-last group-data-[swipe-direction=left]/drawer-popup:justify-start group-data-[swipe-direction=right]/drawer-popup:justify-end group-data-[swipe-direction=up]/drawer-popup:order-last group-data-[swipe-direction=up]/drawer-popup:items-start after:block after:shrink-0 after:rounded-full after:bg-foreground/15 group-data-[swipe-axis=x]/drawer-popup:after:h-24 group-data-[swipe-axis=x]/drawer-popup:after:w-1 group-data-[swipe-axis=y]/drawer-popup:after:h-1 group-data-[swipe-axis=y]/drawer-popup:after:w-24 active:cursor-grabbing",
                className,
            )}
            {...props}
        />
    );
}

function DrawerContent({ className, children, ...props }: DrawerPrimitive.Popup.Props) {
    const { hasSnapPoints, modal, showSwipeHandle, swipeDirection } = useDrawer();
    const swipeAxis = swipeDirection === "down" || swipeDirection === "up" ? "y" : "x";

    return (
        <DrawerPortal>
            {modal === true && <DrawerOverlay data-snap-points={hasSnapPoints ? "" : undefined} />}
            <DrawerPrimitive.Viewport
                data-slot="drawer-viewport"
                data-modal={modal}
                className="pointer-events-none fixed inset-0 z-50 select-none data-[modal=true]:pointer-events-auto"
            >
                <DrawerPrimitive.Popup
                    data-slot="drawer-popup"
                    data-swipe-axis={swipeAxis}
                    data-snap-points={hasSnapPoints ? "" : undefined}
                    className={cn(
                        "group/drawer-popup pointer-events-auto fixed z-50 m-(--drawer-inset,0px) flex h-(--drawer-content-height) max-h-(--drawer-content-max-height,none) min-h-0 w-(--drawer-content-width,auto) transform-[translate3d(var(--translate-x,0px),var(--translate-y,0px),0)_scale(var(--stack-scale))] flex-col bg-card text-sm text-card-foreground shadow-xl ring-1 ring-border transition-[transform,height,opacity,filter] duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform outline-none select-none [interpolate-size:allow-keywords]",
                        "data-nested-drawer-open:overflow-hidden data-nested-drawer-open:brightness-95",
                        "after:pointer-events-none after:absolute after:bg-(--drawer-bleed-background,var(--color-card)) data-[swipe-axis=x]:after:inset-y-0 data-[swipe-axis=x]:after:w-(--bleed) data-[swipe-axis=y]:after:inset-x-0 data-[swipe-axis=y]:after:h-(--bleed) data-[swipe-direction=down]:after:top-full data-[swipe-direction=left]:after:right-full data-[swipe-direction=right]:after:left-full data-[swipe-direction=up]:after:bottom-full",
                        "[--drawer-content-height:var(--drawer-height,auto)] data-[swipe-axis=x]:[--drawer-content-width:calc(100%-1.5rem)] data-[swipe-axis=y]:[--drawer-content-max-height:calc(100dvh-6rem)] data-[swipe-axis=y]:data-snap-points:[--drawer-content-height:100dvh] data-[swipe-axis=x]:sm:[--drawer-content-width:25rem]",
                        "[--bleed:3rem] [--peek:1rem] [--stack-height:var(--drawer-frontmost-height,var(--drawer-height,0px))] [--stack-peek-offset:max(0px,calc((var(--nested-drawers)-var(--stack-progress))*var(--peek)))] [--stack-progress:clamp(0,var(--drawer-swipe-progress),1)] [--stack-scale-base:max(0,calc(1-(var(--nested-drawers)*var(--stack-step))))] [--stack-scale:clamp(0,calc(var(--stack-scale-base)+(var(--stack-step)*var(--stack-progress))),1)] [--stack-shrink:calc(1-var(--stack-scale))] [--stack-step:0.05]",
                        "data-ending-style:transform-(--closed-transform) data-ending-style:opacity-[0.9999] data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-nested-drawer-swiping:duration-0 data-ending-style:data-nested-drawer-swiping:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-starting-style:transform-(--closed-transform) data-swiping:duration-0 data-ending-style:data-swiping:duration-[calc(var(--drawer-swipe-strength)*400ms)]",
                        "data-[swipe-axis=y]:inset-x-0 data-[swipe-axis=y]:data-nested-drawer-open:h-(--stack-height)",
                        "data-[swipe-axis=x]:inset-y-0 data-[swipe-axis=x]:flex-row",
                        "data-[swipe-direction=down]:bottom-0 data-[swipe-direction=down]:origin-bottom data-[swipe-direction=down]:rounded-t-2xl data-[swipe-direction=down]:[--closed-transform:translate3d(0,calc(100%+var(--drawer-inset,0px)+2px),0)] data-[swipe-direction=down]:[--translate-y:calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y)-var(--stack-peek-offset)-(var(--stack-shrink)*var(--stack-height)))]",
                        "data-[swipe-direction=up]:top-0 data-[swipe-direction=up]:origin-top data-[swipe-direction=up]:rounded-b-2xl data-[swipe-direction=up]:[--closed-transform:translate3d(0,calc(-100%-var(--drawer-inset,0px)-2px),0)] data-[swipe-direction=up]:[--translate-y:calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y)+var(--stack-peek-offset)+(var(--stack-shrink)*var(--stack-height)))]",
                        "data-[swipe-direction=left]:left-0 data-[swipe-direction=left]:origin-left data-[swipe-direction=left]:rounded-r-2xl data-[swipe-direction=left]:[--closed-transform:translate3d(calc(-100%-var(--drawer-inset,0px)-2px),0,0)] data-[swipe-direction=left]:[--translate-x:calc(var(--drawer-swipe-movement-x)+var(--stack-peek-offset)+(var(--stack-shrink)*100%))]",
                        "data-[swipe-direction=right]:right-0 data-[swipe-direction=right]:origin-right data-[swipe-direction=right]:rounded-l-2xl data-[swipe-direction=right]:[--closed-transform:translate3d(calc(100%+var(--drawer-inset,0px)+2px),0,0)] data-[swipe-direction=right]:[--translate-x:calc(var(--drawer-swipe-movement-x)-var(--stack-peek-offset)-(var(--stack-shrink)*100%))]",
                        className,
                    )}
                    {...props}
                >
                    {showSwipeHandle && <DrawerSwipeHandle />}
                    <DrawerPrimitive.Content
                        data-slot="drawer-content"
                        className="flex min-h-0 flex-1 flex-col overflow-hidden overscroll-contain rounded-[inherit] transition-opacity duration-300 ease-[cubic-bezier(0.45,1.005,0,1.005)] select-text group-data-nested-drawer-open/drawer-popup:opacity-0 group-data-nested-drawer-swiping/drawer-popup:opacity-100 group-data-swiping/drawer-popup:select-none"
                    >
                        {children}
                    </DrawerPrimitive.Content>
                </DrawerPrimitive.Popup>
            </DrawerPrimitive.Viewport>
        </DrawerPortal>
    );
}

function DrawerHeader({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="drawer-header"
            className={cn(
                "flex shrink-0 flex-col gap-0.5 px-4 pt-6 group-data-[swipe-axis=y]/drawer-popup:text-center md:px-6",
                className,
            )}
            {...props}
        />
    );
}

function DrawerFooter({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="drawer-footer"
            className={cn("mt-auto flex shrink-0 flex-col gap-3 p-4 md:px-6", className)}
            {...props}
        />
    );
}

function DrawerTitle({ className, ...props }: DrawerPrimitive.Title.Props) {
    return (
        <DrawerPrimitive.Title
            data-slot="drawer-title"
            className={cn("text-lg font-medium text-foreground", className)}
            {...props}
        />
    );
}

function DrawerDescription({ className, ...props }: DrawerPrimitive.Description.Props) {
    return (
        <DrawerPrimitive.Description
            data-slot="drawer-description"
            className={cn("text-sm text-balance text-muted-foreground", className)}
            {...props}
        />
    );
}

export {
    Drawer,
    DrawerPortal,
    DrawerOverlay,
    DrawerSwipeHandle,
    DrawerTrigger,
    DrawerClose,
    DrawerContent,
    DrawerHeader,
    DrawerFooter,
    DrawerTitle,
    DrawerDescription,
};
```

## Links

- Interactive page: `/components/drawer`
- Base UI Drawer: https://base-ui.com/react/components/drawer
- shadcn Drawer: https://ui.shadcn.com/docs/components/base/drawer
