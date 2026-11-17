---
title: Navigation Menu
description: Links a site's sections from a bar. A shadcn-compatible Navigation Menu with the Untitled UI look.
base: base
component: true
---

# Navigation Menu

Links a site's sections from a bar. Gantry's Navigation Menu keeps shadcn's parts on Base UI, with one shared popup that slides and resizes between triggers.

## Quick reference

```tsx
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

<NavigationMenu>
    <NavigationMenuList>
        <NavigationMenuItem>
            <NavigationMenuTrigger>Product</NavigationMenuTrigger>
            <NavigationMenuContent>
                <NavigationMenuLink href="/analytics">Analytics</NavigationMenuLink>
            </NavigationMenuContent>
        </NavigationMenuItem>
    </NavigationMenuList>
</NavigationMenu>;
```

- The popup stays closed until a trigger is hovered, focused and pressed, or clicked.
- Content is 416px wide, and never wider than the screen minus 32px.
- Use `render` on a link for router links.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/navigation-menu
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/navigation-menu.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add @base-ui/react class-variance-authority cn @untitledui/icons
```

2. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Save the source in the [Source](#source) section as `components/ui/navigation-menu.tsx`.

4. Update the import paths to match your project.

## Usage

### A plain link in the bar

```tsx
<NavigationMenuItem>
    <NavigationMenuLink href="/pricing" className={navigationMenuTriggerStyle()}>
        Pricing
    </NavigationMenuLink>
</NavigationMenuItem>
```

### Alignment

```tsx
<NavigationMenu align="center">...</NavigationMenu>
```

### Router links

```tsx
<NavigationMenuLink render={<Link to="/analytics" />}>Analytics</NavigationMenuLink>
```

## API reference

### NavigationMenu

Accepts every prop of Base UI's `NavigationMenu.Root`.

| Prop    | Type                           | Default   | Description                 |
| ------- | ------------------------------ | --------- | --------------------------- |
| `align` | `"start" \| "center" \| "end"` | `"start"` | Popup alignment on the bar. |

### NavigationMenuPositioner

Rendered for you. Accepts every prop of Base UI's `NavigationMenu.Positioner`, with `sideOffset` 8.

### Other parts

`NavigationMenuList`, `NavigationMenuItem`, `NavigationMenuTrigger`, `NavigationMenuContent`, `NavigationMenuLink` and `NavigationMenuIndicator` accept the props of their Base UI parts.

### navigationMenuTriggerStyle

Returns the trigger's class string, for links that sit in the bar.

### Attributes

Each part sets `data-slot` to its kebab-case name, such as `navigation-menu-trigger`.

## Variants

Navigation Menu has no variants.

## Sizes

Navigation Menu has one size: 36px triggers with 14px medium text.

## Anatomy

```text
NavigationMenu
├── NavigationMenuList
│   └── NavigationMenuItem
│       ├── NavigationMenuTrigger
│       └── NavigationMenuContent > NavigationMenuLink
└── NavigationMenuPositioner (automatic)
```

## States

| State  | Treatment                                                       |
| ------ | --------------------------------------------------------------- |
| Hover  | Trigger or link goes to `bg-accent`, 100ms linear.              |
| Open   | Popup scales in from 95%, and the chevron turns.                |
| Switch | Popup slides and resizes over 350ms, and content slides across. |

## Required tokens

```css
@theme inline {
    --color-popover: var(--popover);
    --color-popover-foreground: var(--popover-foreground);
    --color-accent: var(--accent);
    --color-border: var(--border);
    --color-foreground: var(--foreground);
    --color-ring: var(--ring);
}
```

## Differences from shadcn

| Topic   | shadcn                | Gantry                      |
| ------- | --------------------- | --------------------------- |
| Popup   | 8px corners, `shadow` | 12px corners, `shadow-lg`   |
| Content | Sized to content      | 416px, capped to the screen |
| Bar     | Single row            | Wraps on narrow screens     |
| Icons   | `lucide-react`        | `@untitledui/icons`         |

## Rules

- Do use it for site navigation. Use Menubar for commands.
- Do not add an open control to a playground.
- Do not import icons from `lucide-react`.

## Source

`components/ui/navigation-menu.tsx`

```tsx
import { NavigationMenu as NavigationMenuPrimitive } from "@base-ui/react/navigation-menu";
import { ChevronDown } from "@untitledui/icons";
import { cva } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentPropsWithRef } from "react";

function NavigationMenu({
    align = "start",
    className,
    children,
    ...props
}: NavigationMenuPrimitive.Root.Props & Pick<NavigationMenuPrimitive.Positioner.Props, "align">) {
    return (
        <NavigationMenuPrimitive.Root
            data-slot="navigation-menu"
            className={cn(
                "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
                className,
            )}
            {...props}
        >
            {children}
            <NavigationMenuPositioner align={align} />
        </NavigationMenuPrimitive.Root>
    );
}

function NavigationMenuList({
    className,
    ...props
}: ComponentPropsWithRef<typeof NavigationMenuPrimitive.List>) {
    return (
        <NavigationMenuPrimitive.List
            data-slot="navigation-menu-list"
            className={cn(
                "group flex flex-1 list-none flex-wrap items-center justify-center gap-0.5",
                className,
            )}
            {...props}
        />
    );
}

function NavigationMenuItem({
    className,
    ...props
}: ComponentPropsWithRef<typeof NavigationMenuPrimitive.Item>) {
    return (
        <NavigationMenuPrimitive.Item
            data-slot="navigation-menu-item"
            className={cn("relative", className)}
            {...props}
        />
    );
}

const navigationMenuTriggerStyle = cva(
    "group/navigation-menu-trigger inline-flex h-9 w-max cursor-pointer items-center justify-center gap-1 rounded-md px-3 text-sm font-medium text-foreground/80 transition-colors duration-100 ease-linear hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 data-popup-open:bg-accent data-popup-open:text-foreground",
);

function NavigationMenuTrigger({
    className,
    children,
    ...props
}: NavigationMenuPrimitive.Trigger.Props) {
    return (
        <NavigationMenuPrimitive.Trigger
            data-slot="navigation-menu-trigger"
            className={cn(navigationMenuTriggerStyle(), className)}
            {...props}
        >
            {children}
            <ChevronDown
                aria-hidden="true"
                className="size-4 stroke-[2.25px] text-foreground/40 transition-transform duration-200 ease-out group-data-popup-open/navigation-menu-trigger:rotate-180"
            />
        </NavigationMenuPrimitive.Trigger>
    );
}

function NavigationMenuContent({ className, ...props }: NavigationMenuPrimitive.Content.Props) {
    return (
        <NavigationMenuPrimitive.Content
            data-slot="navigation-menu-content"
            className={cn(
                "h-full w-[min(calc(100vw-2rem),26rem)] p-1.5 transition-[opacity,transform,translate] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:opacity-0 data-starting-style:opacity-0 data-ending-style:data-[activation-direction=left]:translate-x-1/2 data-starting-style:data-[activation-direction=left]:-translate-x-1/2 data-ending-style:data-[activation-direction=right]:-translate-x-1/2 data-starting-style:data-[activation-direction=right]:translate-x-1/2",
                className,
            )}
            {...props}
        />
    );
}

function NavigationMenuPositioner({
    className,
    side = "bottom",
    sideOffset = 8,
    align = "start",
    alignOffset = 0,
    ...props
}: NavigationMenuPrimitive.Positioner.Props) {
    return (
        <NavigationMenuPrimitive.Portal>
            <NavigationMenuPrimitive.Positioner
                data-slot="navigation-menu-positioner"
                side={side}
                sideOffset={sideOffset}
                align={align}
                alignOffset={alignOffset}
                className={cn(
                    "isolate z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) transition-[top,left,right,bottom] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] before:absolute before:inset-x-0 before:h-2.5 before:content-[''] data-instant:transition-none data-[side=bottom]:before:-top-2.5",
                    className,
                )}
                {...props}
            >
                <NavigationMenuPrimitive.Popup
                    data-slot="navigation-menu-popup"
                    className="relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin) rounded-xl bg-popover text-popover-foreground shadow-lg ring-1 ring-border transition-[opacity,transform,width,height,scale,translate] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-150 data-starting-style:scale-95 data-starting-style:opacity-0"
                >
                    <NavigationMenuPrimitive.Viewport className="relative size-full overflow-hidden rounded-[inherit]" />
                </NavigationMenuPrimitive.Popup>
            </NavigationMenuPrimitive.Positioner>
        </NavigationMenuPrimitive.Portal>
    );
}

function NavigationMenuLink({ className, ...props }: NavigationMenuPrimitive.Link.Props) {
    return (
        <NavigationMenuPrimitive.Link
            data-slot="navigation-menu-link"
            className={cn(
                "flex items-center gap-2 rounded-md p-2 text-sm font-medium text-foreground/80 transition-colors duration-100 ease-linear hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring data-active:bg-accent data-active:text-foreground [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-foreground/40",
                className,
            )}
            {...props}
        />
    );
}

function NavigationMenuIndicator({
    className,
    ...props
}: ComponentPropsWithRef<typeof NavigationMenuPrimitive.Icon>) {
    return (
        <NavigationMenuPrimitive.Icon
            data-slot="navigation-menu-indicator"
            className={cn(
                "top-full z-1 flex h-1.5 items-end justify-center overflow-hidden",
                className,
            )}
            {...props}
        >
            <div className="relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm bg-border shadow-md" />
        </NavigationMenuPrimitive.Icon>
    );
}

export {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuIndicator,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    navigationMenuTriggerStyle,
    NavigationMenuPositioner,
};
```

## Links

- Interactive page: `/components/navigation-menu`
- Untitled UI header navigation: https://www.untitledui.com/react/components/header-navigations
- Base UI Navigation Menu: https://base-ui.com/react/components/navigation-menu
- shadcn Navigation Menu: https://ui.shadcn.com/docs/components/base/navigation-menu
