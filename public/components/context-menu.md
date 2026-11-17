---
title: Context Menu
description: Shows actions on right-click or long-press. A shadcn-compatible Context Menu with the Untitled UI look.
base: base
component: true
---

# Context Menu

Shows actions on right-click or long-press. Gantry's Context Menu keeps shadcn's fifteen exports on Base UI and reuses Dropdown Menu's popup and items.

## Quick reference

```tsx
import {
    ContextMenu,
    ContextMenuContent,
    ContextMenuItem,
    ContextMenuTrigger,
} from "@/components/ui/context-menu";

<ContextMenu>
    <ContextMenuTrigger className="h-36 rounded-xl border border-dashed">
        Right-click here
    </ContextMenuTrigger>
    <ContextMenuContent>
        <ContextMenuItem>Rename</ContextMenuItem>
        <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
    </ContextMenuContent>
</ContextMenu>;
```

- The menu stays closed until a right-click or long-press on the trigger.
- `ContextMenuTrigger` renders a `<div>`, so style it as the target area.
- Every action must also be reachable some other way, because touch and keyboard users may not find it.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/context-menu
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/context-menu.json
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

3. Save the source in the [Source](#source) section as `components/ui/context-menu.tsx`.

4. Update the import paths to match your project.

## Usage

### Icons and shortcuts

```tsx
<ContextMenuItem>
    <Edit01 />
    Rename<ContextMenuShortcut>R</ContextMenuShortcut>
</ContextMenuItem>
```

### Submenu

```tsx
<ContextMenuSub>
    <ContextMenuSubTrigger>More tools</ContextMenuSubTrigger>
    <ContextMenuSubContent>
        <ContextMenuItem>Save page</ContextMenuItem>
    </ContextMenuSubContent>
</ContextMenuSub>
```

### Checkboxes and radios

```tsx
<ContextMenuCheckboxItem defaultChecked>Show grid</ContextMenuCheckboxItem>

<ContextMenuRadioGroup defaultValue="light">
    <ContextMenuRadioItem value="light">Light</ContextMenuRadioItem>
</ContextMenuRadioGroup>
```

## API reference

### ContextMenu

Accepts every prop of Base UI's `ContextMenu.Root`, including `open`, `defaultOpen`, `onOpenChange` and `disabled`.

### ContextMenuTrigger

Accepts every prop of Base UI's `ContextMenu.Trigger`.

### ContextMenuContent

Accepts every prop of Base UI's `ContextMenu.Popup`.

| Prop          | Type                                     | Default   | Description              |
| ------------- | ---------------------------------------- | --------- | ------------------------ |
| `side`        | `"top" \| "bottom" \| "left" \| "right"` | `"right"` | Side of the pointer.     |
| `sideOffset`  | `number`                                 | `0`       | Pixels from the pointer. |
| `align`       | `"start" \| "center" \| "end"`           | `"start"` | Alignment on that side.  |
| `alignOffset` | `number`                                 | `4`       | Pixels along that side.  |

### Items

`ContextMenuItem`, `ContextMenuCheckboxItem`, `ContextMenuRadioGroup`, `ContextMenuRadioItem`, `ContextMenuLabel`, `ContextMenuGroup`, `ContextMenuSeparator`, `ContextMenuShortcut`, `ContextMenuSub`, `ContextMenuSubTrigger`, `ContextMenuSubContent` and `ContextMenuPortal` accept the same props as their `DropdownMenu` parts, including `inset` and `variant`.

### Attributes

Each part sets `data-slot` to its kebab-case name, such as `context-menu-item`. Check and radio indicators keep Dropdown Menu's slots.

## Variants

| Item variant  | Treatment                                                               |
| ------------- | ----------------------------------------------------------------------- |
| `default`     | `text-foreground/80`, `bg-accent` when highlighted.                     |
| `destructive` | `text-destructive` text and icon, `bg-destructive/10` when highlighted. |

## Sizes

Context Menu has one size, as compact as shadcn's: 28px items with 14px medium text in a popup at least 128px wide.

## Anatomy

```text
ContextMenu
├── ContextMenuTrigger
└── ContextMenuContent
    ├── ContextMenuGroup > ContextMenuLabel, ContextMenuItem
    ├── ContextMenuSeparator
    └── ContextMenuSub > ContextMenuSubTrigger, ContextMenuSubContent
```

## States

| State     | Treatment                       |
| --------- | ------------------------------- |
| Open      | Fades in over 150ms.            |
| Closed    | Fades out over 100ms.           |
| Highlight | `bg-accent` on the item.        |
| Disabled  | 50% opacity, no pointer events. |

## Required tokens

Context Menu reads the same tokens as Dropdown Menu.

## Differences from shadcn

| Topic | shadcn           | Gantry                |
| ----- | ---------------- | --------------------- |
| Items | Separate styles  | Dropdown Menu's items |
| Width | Sized to content | 216px                 |
| Icons | `lucide-react`   | `@untitledui/icons`   |

## Rules

- Do offer the same actions somewhere visible.
- Do not open it on mount or add an open control to a playground.
- Do not import icons from `lucide-react`.

## Source

`components/ui/context-menu.tsx`

```tsx
import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu";
import { cn } from "cn";
import type { ComponentProps } from "react";
import {
    DropdownMenuCheckboxItem,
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
    menuPopupClassName,
} from "@/components/ui/dropdown-menu";

function ContextMenu({ ...props }: ContextMenuPrimitive.Root.Props) {
    return <ContextMenuPrimitive.Root data-slot="context-menu" {...props} />;
}

function ContextMenuPortal({ ...props }: ComponentProps<typeof DropdownMenuPortal>) {
    return <DropdownMenuPortal data-slot="context-menu-portal" {...props} />;
}

function ContextMenuTrigger({ className, ...props }: ContextMenuPrimitive.Trigger.Props) {
    return (
        <ContextMenuPrimitive.Trigger
            data-slot="context-menu-trigger"
            className={cn("select-none", className)}
            {...props}
        />
    );
}

function ContextMenuContent({
    className,
    align = "start",
    alignOffset = 4,
    side = "right",
    sideOffset = 0,
    ...props
}: ContextMenuPrimitive.Popup.Props &
    Pick<ContextMenuPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">) {
    return (
        <ContextMenuPrimitive.Portal>
            <ContextMenuPrimitive.Positioner
                className="isolate z-50 outline-none"
                align={align}
                alignOffset={alignOffset}
                side={side}
                sideOffset={sideOffset}
            >
                <ContextMenuPrimitive.Popup
                    data-slot="context-menu-content"
                    className={cn(menuPopupClassName, className)}
                    {...props}
                />
            </ContextMenuPrimitive.Positioner>
        </ContextMenuPrimitive.Portal>
    );
}

function ContextMenuGroup({ ...props }: ComponentProps<typeof DropdownMenuGroup>) {
    return <DropdownMenuGroup data-slot="context-menu-group" {...props} />;
}

function ContextMenuLabel({ ...props }: ComponentProps<typeof DropdownMenuLabel>) {
    return <DropdownMenuLabel data-slot="context-menu-label" {...props} />;
}

function ContextMenuItem({ ...props }: ComponentProps<typeof DropdownMenuItem>) {
    return <DropdownMenuItem data-slot="context-menu-item" {...props} />;
}

function ContextMenuSub({ ...props }: ComponentProps<typeof DropdownMenuSub>) {
    return <DropdownMenuSub data-slot="context-menu-sub" {...props} />;
}

function ContextMenuSubTrigger({ ...props }: ComponentProps<typeof DropdownMenuSubTrigger>) {
    return <DropdownMenuSubTrigger data-slot="context-menu-sub-trigger" {...props} />;
}

function ContextMenuSubContent({ ...props }: ComponentProps<typeof DropdownMenuSubContent>) {
    return <DropdownMenuSubContent data-slot="context-menu-sub-content" {...props} />;
}

function ContextMenuCheckboxItem({ ...props }: ComponentProps<typeof DropdownMenuCheckboxItem>) {
    return <DropdownMenuCheckboxItem data-slot="context-menu-checkbox-item" {...props} />;
}

function ContextMenuRadioGroup({ ...props }: ComponentProps<typeof DropdownMenuRadioGroup>) {
    return <DropdownMenuRadioGroup data-slot="context-menu-radio-group" {...props} />;
}

function ContextMenuRadioItem({ ...props }: ComponentProps<typeof DropdownMenuRadioItem>) {
    return <DropdownMenuRadioItem data-slot="context-menu-radio-item" {...props} />;
}

function ContextMenuSeparator({ ...props }: ComponentProps<typeof DropdownMenuSeparator>) {
    return <DropdownMenuSeparator data-slot="context-menu-separator" {...props} />;
}

function ContextMenuShortcut({ ...props }: ComponentProps<typeof DropdownMenuShortcut>) {
    return <DropdownMenuShortcut data-slot="context-menu-shortcut" {...props} />;
}

export {
    ContextMenu,
    ContextMenuTrigger,
    ContextMenuContent,
    ContextMenuItem,
    ContextMenuCheckboxItem,
    ContextMenuRadioItem,
    ContextMenuLabel,
    ContextMenuSeparator,
    ContextMenuShortcut,
    ContextMenuGroup,
    ContextMenuPortal,
    ContextMenuSub,
    ContextMenuSubContent,
    ContextMenuSubTrigger,
    ContextMenuRadioGroup,
};
```

## Links

- Interactive page: `/components/context-menu`
- Base UI Context Menu: https://base-ui.com/react/components/context-menu
- shadcn Context Menu: https://ui.shadcn.com/docs/components/base/context-menu
