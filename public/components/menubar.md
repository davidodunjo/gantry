---
title: Menubar
description: Groups menus along a persistent bar. A shadcn-compatible Menubar with the Untitled UI look.
base: base
component: true
---

# Menubar

Groups menus along a persistent bar. Gantry's Menubar keeps shadcn's sixteen exports on Base UI and reuses Dropdown Menu's popup and items.

## Quick reference

```tsx
import {
    Menubar,
    MenubarContent,
    MenubarItem,
    MenubarMenu,
    MenubarTrigger,
} from "@/components/ui/menubar";

<Menubar>
    <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
            <MenubarItem>New tab</MenubarItem>
        </MenubarContent>
    </MenubarMenu>
</Menubar>;
```

- Menus stay closed until a trigger is clicked. Once one is open, hovering another trigger switches to it.
- The bar wraps on narrow screens instead of scrolling.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/menubar
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/menubar.json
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

2. Add Gantry's `dropdown-menu` component.

3. Save the source in the [Source](#source) section as `components/ui/menubar.tsx`.

4. Update the import paths to match your project.

## Usage

### Shortcuts

```tsx
<MenubarItem>
    New tab<MenubarShortcut>⌘T</MenubarShortcut>
</MenubarItem>
```

### Submenu

```tsx
<MenubarSub>
    <MenubarSubTrigger>Share</MenubarSubTrigger>
    <MenubarSubContent>
        <MenubarItem>Email link</MenubarItem>
    </MenubarSubContent>
</MenubarSub>
```

### Checkboxes and radios

```tsx
<MenubarCheckboxItem defaultChecked>Show toolbar</MenubarCheckboxItem>

<MenubarRadioGroup defaultValue="comfortable">
    <MenubarRadioItem value="comfortable">Comfortable</MenubarRadioItem>
</MenubarRadioGroup>
```

## API reference

### Menubar

Accepts every prop of Base UI's `Menubar`, including `orientation`, `loopFocus`, `modal` and `disabled`.

### MenubarContent

Accepts every prop of `DropdownMenuContent`.

| Prop          | Type                           | Default   | Description              |
| ------------- | ------------------------------ | --------- | ------------------------ |
| `sideOffset`  | `number`                       | `8`       | Pixels from the trigger. |
| `align`       | `"start" \| "center" \| "end"` | `"start"` | Alignment on the edge.   |
| `alignOffset` | `number`                       | `-4`      | Pixels along the edge.   |

### Items

`MenubarMenu`, `MenubarTrigger`, `MenubarItem`, `MenubarCheckboxItem`, `MenubarRadioGroup`, `MenubarRadioItem`, `MenubarLabel`, `MenubarGroup`, `MenubarSeparator`, `MenubarShortcut`, `MenubarSub`, `MenubarSubTrigger`, `MenubarSubContent` and `MenubarPortal` accept the same props as their `DropdownMenu` parts.

### Attributes

Each part sets `data-slot` to its kebab-case name, such as `menubar-trigger`. Check and radio indicators keep Dropdown Menu's slots.

## Variants

Menubar has no variants of its own. Items take `default` and `destructive`.

## Sizes

Menubar has one size: a 40px bar with 32px triggers and 14px medium text.

## Anatomy

```text
Menubar
└── MenubarMenu
    ├── MenubarTrigger
    └── MenubarContent
        ├── MenubarItem
        └── MenubarSub
```

## States

| State | Treatment                                  |
| ----- | ------------------------------------------ |
| Hover | Trigger goes to `bg-accent`.               |
| Open  | Trigger stays `bg-accent`, popup fades in. |
| Focus | 2px outline, 2px offset, `outline-ring`.   |

## Required tokens

Menubar reads the same tokens as Dropdown Menu, plus `--card`.

## Differences from shadcn

| Topic   | shadcn         | Gantry                     |
| ------- | -------------- | -------------------------- |
| Height  | 32px           | 40px                       |
| Surface | Bordered       | Inset ring and `shadow-xs` |
| Narrow  | Overflows      | Wraps                      |
| Items   | Own styles     | Dropdown Menu's items      |
| Icons   | `lucide-react` | `@untitledui/icons`        |

## Rules

- Do use Menubar for app-style command menus. Use Navigation Menu for site links.
- Do not add an open control to a playground.
- Do not import icons from `lucide-react`.

## Source

`components/ui/menubar.tsx`

```tsx
import { Menubar as MenubarPrimitive } from "@base-ui/react/menubar";
import { cn } from "cn";
import type { ComponentProps } from "react";
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuPortal,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function Menubar({ className, ...props }: MenubarPrimitive.Props) {
    return (
        <MenubarPrimitive
            data-slot="menubar"
            className={cn(
                "flex min-h-10 w-fit max-w-full flex-wrap items-center gap-0.5 rounded-lg bg-card p-1 shadow-xs ring-1 ring-border ring-inset",
                className,
            )}
            {...props}
        />
    );
}

function MenubarMenu({ ...props }: ComponentProps<typeof DropdownMenu>) {
    return <DropdownMenu data-slot="menubar-menu" {...props} />;
}

function MenubarGroup({ ...props }: ComponentProps<typeof DropdownMenuGroup>) {
    return <DropdownMenuGroup data-slot="menubar-group" {...props} />;
}

function MenubarPortal({ ...props }: ComponentProps<typeof DropdownMenuPortal>) {
    return <DropdownMenuPortal data-slot="menubar-portal" {...props} />;
}

function MenubarTrigger({ className, ...props }: ComponentProps<typeof DropdownMenuTrigger>) {
    return (
        <DropdownMenuTrigger
            data-slot="menubar-trigger"
            className={cn(
                "flex h-8 cursor-pointer items-center rounded-md px-2.5 text-sm font-medium text-foreground/80 transition-colors duration-feedback ease-feedback select-none hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-popup-open:bg-accent data-popup-open:text-foreground",
                className,
            )}
            {...props}
        />
    );
}

function MenubarContent({
    align = "start",
    alignOffset = -4,
    sideOffset = 8,
    ...props
}: ComponentProps<typeof DropdownMenuContent>) {
    return (
        <DropdownMenuContent
            data-slot="menubar-content"
            align={align}
            alignOffset={alignOffset}
            sideOffset={sideOffset}
            {...props}
        />
    );
}

function MenubarItem({ ...props }: ComponentProps<typeof DropdownMenuItem>) {
    return <DropdownMenuItem data-slot="menubar-item" {...props} />;
}

function MenubarCheckboxItem({ ...props }: ComponentProps<typeof DropdownMenuCheckboxItem>) {
    return <DropdownMenuCheckboxItem data-slot="menubar-checkbox-item" {...props} />;
}

function MenubarRadioGroup({ ...props }: ComponentProps<typeof DropdownMenuRadioGroup>) {
    return <DropdownMenuRadioGroup data-slot="menubar-radio-group" {...props} />;
}

function MenubarRadioItem({ ...props }: ComponentProps<typeof DropdownMenuRadioItem>) {
    return <DropdownMenuRadioItem data-slot="menubar-radio-item" {...props} />;
}

function MenubarLabel({ ...props }: ComponentProps<typeof DropdownMenuLabel>) {
    return <DropdownMenuLabel data-slot="menubar-label" {...props} />;
}

function MenubarSeparator({ ...props }: ComponentProps<typeof DropdownMenuSeparator>) {
    return <DropdownMenuSeparator data-slot="menubar-separator" {...props} />;
}

function MenubarShortcut({ ...props }: ComponentProps<typeof DropdownMenuShortcut>) {
    return <DropdownMenuShortcut data-slot="menubar-shortcut" {...props} />;
}

function MenubarSub({ ...props }: ComponentProps<typeof DropdownMenuSub>) {
    return <DropdownMenuSub data-slot="menubar-sub" {...props} />;
}

function MenubarSubTrigger({ ...props }: ComponentProps<typeof DropdownMenuSubTrigger>) {
    return <DropdownMenuSubTrigger data-slot="menubar-sub-trigger" {...props} />;
}

function MenubarSubContent({ ...props }: ComponentProps<typeof DropdownMenuSubContent>) {
    return <DropdownMenuSubContent data-slot="menubar-sub-content" {...props} />;
}

export {
    Menubar,
    MenubarPortal,
    MenubarMenu,
    MenubarTrigger,
    MenubarContent,
    MenubarGroup,
    MenubarSeparator,
    MenubarLabel,
    MenubarItem,
    MenubarShortcut,
    MenubarCheckboxItem,
    MenubarRadioGroup,
    MenubarRadioItem,
    MenubarSub,
    MenubarSubTrigger,
    MenubarSubContent,
};
```

## Links

- Interactive page: `/components/menubar`
- Base UI Menubar: https://base-ui.com/react/components/menubar
- shadcn Menubar: https://ui.shadcn.com/docs/components/base/menubar
