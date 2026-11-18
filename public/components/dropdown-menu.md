---
title: Dropdown Menu
description: Shows a list of actions from a trigger. A shadcn-compatible Dropdown Menu with the Untitled UI look.
base: base
component: true
---

# Dropdown Menu

Shows a list of actions from a trigger. Gantry's Dropdown Menu keeps shadcn's fifteen exports, built on Base UI's Menu, and applies Untitled UI's popover, leading icons and left check marks in a monochrome theme.

## Quick reference

```tsx
import { ChevronDown } from "@untitledui/icons";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuShortcut,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

<DropdownMenu>
    <DropdownMenuTrigger render={<Button variant="outline" />}>
        Account
        <ChevronDown data-icon="inline-end" />
    </DropdownMenuTrigger>
    <DropdownMenuContent>
        <DropdownMenuItem>
            Copy<DropdownMenuShortcut>⌘C</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
    </DropdownMenuContent>
</DropdownMenu>;
```

- The menu stays closed until the trigger is clicked or opened from the keyboard.
- `DropdownMenuTrigger` renders a `<button>`. Use `render` to make a Button the trigger.
- An icon placed first in an item becomes a 16px muted leading icon.
- The popup is 216px wide and never narrower than the trigger.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/dropdown-menu
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/dropdown-menu.json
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

3. Save the source in the [Source](#source) section as `components/ui/dropdown-menu.tsx`, and Gantry's `components/ui/list-item.ts` beside it. Every list's items share that file's padding.

4. Update the import paths to match your project.

## Usage

### Icons

```tsx
import { Settings01, User01 } from "@untitledui/icons";

<DropdownMenuContent>
    <DropdownMenuItem>
        <User01 />
        View profile<DropdownMenuShortcut>⌘K</DropdownMenuShortcut>
    </DropdownMenuItem>
    <DropdownMenuItem>
        <Settings01 />
        Settings
    </DropdownMenuItem>
</DropdownMenuContent>;
```

### Turning chevron

The trigger Button gets `aria-expanded` while open, so a chevron can turn with it.

```tsx
<ChevronDown
    data-icon="inline-end"
    className="transition-transform duration-150 ease-out group-aria-expanded/button:rotate-180"
/>
```

### Checkboxes

Check marks sit before the text, as Untitled's do. `inset` lines a label up with the item text.

```tsx
<DropdownMenuGroup>
    <DropdownMenuLabel inset>View</DropdownMenuLabel>
    <DropdownMenuCheckboxItem defaultChecked>Show bookmarks</DropdownMenuCheckboxItem>
    <DropdownMenuCheckboxItem>Show full URLs</DropdownMenuCheckboxItem>
</DropdownMenuGroup>
```

### Radio items

```tsx
<DropdownMenuRadioGroup defaultValue="comfortable">
    <DropdownMenuRadioItem value="compact">Compact</DropdownMenuRadioItem>
    <DropdownMenuRadioItem value="comfortable">Comfortable</DropdownMenuRadioItem>
</DropdownMenuRadioGroup>
```

### Submenu

```tsx
<DropdownMenuSub>
    <DropdownMenuSubTrigger>View details</DropdownMenuSubTrigger>
    <DropdownMenuSubContent>
        <DropdownMenuItem>Share</DropdownMenuItem>
        <DropdownMenuItem>Archive</DropdownMenuItem>
    </DropdownMenuSubContent>
</DropdownMenuSub>
```

### Icon trigger

```tsx
import { DotsVertical } from "@untitledui/icons";

<DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label="Open menu" />}>
    <DotsVertical />
</DropdownMenuTrigger>;
```

## API reference

### DropdownMenu

Accepts every prop of Base UI's `Menu.Root`.

| Prop           | Type                      | Default | Description                           |
| -------------- | ------------------------- | ------- | ------------------------------------- |
| `open`         | `boolean`                 | none    | Controlled open state.                |
| `defaultOpen`  | `boolean`                 | `false` | Initial uncontrolled state.           |
| `onOpenChange` | `(open, details) => void` | none    | Called when the menu opens or closes. |
| `modal`        | `boolean`                 | `true`  | Locks page scroll while open.         |
| `loopFocus`    | `boolean`                 | `true`  | Wraps arrow-key focus at the ends.    |
| `disabled`     | `boolean`                 | `false` | Stops the menu from opening.          |

### DropdownMenuTrigger

Accepts every prop of Base UI's `Menu.Trigger`.

| Prop          | Type                       | Default | Description                       |
| ------------- | -------------------------- | ------- | --------------------------------- |
| `render`      | `ReactElement \| function` | none    | Replaces the rendered `<button>`. |
| `openOnHover` | `boolean`                  | `false` | Opens on hover as well as click.  |
| `disabled`    | `boolean`                  | `false` | Stops this trigger from opening.  |

### DropdownMenuContent

Accepts every prop of Base UI's `Menu.Popup`.

| Prop          | Type                                     | Default    | Description                                 |
| ------------- | ---------------------------------------- | ---------- | ------------------------------------------- |
| `side`        | `"top" \| "bottom" \| "left" \| "right"` | `"bottom"` | Side of the trigger.                        |
| `sideOffset`  | `number`                                 | `4`        | Pixels from the trigger.                    |
| `align`       | `"start" \| "center" \| "end"`           | `"start"`  | Alignment on the trigger's edge.            |
| `alignOffset` | `number`                                 | `0`        | Pixels along the edge.                      |
| `className`   | `string`                                 | none       | Merged last. Set `w-*` to change the width. |

### DropdownMenuItem

Accepts every prop of Base UI's `Menu.Item`.

| Prop           | Type                         | Default     | Description                              |
| -------------- | ---------------------------- | ----------- | ---------------------------------------- |
| `variant`      | `"default" \| "destructive"` | `"default"` | Destructive turns the text and icon red. |
| `inset`        | `boolean`                    | `false`     | Indents the text past an icon's width.   |
| `closeOnClick` | `boolean`                    | `true`      | Closes the menu when chosen.             |
| `disabled`     | `boolean`                    | `false`     | Dims the item and skips it.              |

### DropdownMenuCheckboxItem

Accepts every prop of Base UI's `Menu.CheckboxItem`, plus `inset`. `checked`, `defaultChecked` and `onCheckedChange` control it. It stays open when chosen.

### DropdownMenuRadioGroup, DropdownMenuRadioItem

Accept every prop of Base UI's `Menu.RadioGroup` and `Menu.RadioItem`. The group takes `value`, `defaultValue` and `onValueChange`. Each item takes `value`.

### DropdownMenuSub, DropdownMenuSubTrigger, DropdownMenuSubContent

Accept every prop of Base UI's `Menu.SubmenuRoot`, `Menu.SubmenuTrigger` and Gantry's `DropdownMenuContent`. The submenu opens to the right, 200px wide, with its first item level with the trigger.

### DropdownMenuGroup, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuPortal

`DropdownMenuLabel` must sit inside a `DropdownMenuGroup` and takes `inset`. `DropdownMenuShortcut` is a `<span>` pushed to the end of an item.

### Attributes

| Attribute                           | Set on      | Effect                                  |
| ----------------------------------- | ----------- | --------------------------------------- |
| `data-slot="dropdown-menu-content"` | Popup       | Set automatically.                      |
| `data-slot="dropdown-menu-item"`    | Item        | Set automatically.                      |
| `data-variant`                      | Item        | `default` or `destructive`.             |
| `data-inset`                        | Item, label | Present with `inset`.                   |
| `data-highlighted`                  | Item        | Present under the pointer or keyboard.  |
| `data-popup-open`                   | Sub trigger | Present while its submenu is open.      |
| `data-checked`, `data-unchecked`    | Indicator   | Hides the check mark when unchecked.    |
| `data-side`                         | Popup       | The side it landed on after collisions. |

## Variants

| Item variant  | Treatment                                                               |
| ------------- | ----------------------------------------------------------------------- |
| `default`     | `text-foreground/80`, `bg-accent` when highlighted.                     |
| `destructive` | `text-destructive` text and icon, `bg-destructive/10` when highlighted. |

## Sizes

Dropdown Menu has one size, as compact as shadcn's: 28px items with 14px medium text in a popup at least 128px wide.

## Anatomy

| Part      | Value                                                                             | Purpose          |
| --------- | --------------------------------------------------------------------------------- | ---------------- |
| Popup     | `min-w-32`, `rounded-lg`, `bg-popover`, `ring-1 ring-border`, `shadow-lg`, `py-1` | Holds the items. |
| Item      | `mx-1`, `px-1.5 py-1`, `rounded-md`, `gap-1.5`, `text-sm font-medium`             | One action.      |
| Icon      | 16px, `stroke-[2.25px]`, `text-foreground/40`                                     | Leading glyph.   |
| Check     | 16px, `text-primary`, before the text                                             | Checked state.   |
| Shortcut  | `text-xs font-medium text-muted-foreground`, `ms-auto`                            | Keyboard hint.   |
| Label     | `text-xs font-medium text-muted-foreground`, `px-4`                               | Names a group.   |
| Separator | 1px, `bg-border`, full width, `my-1`                                              | Splits groups.   |

## States

| State     | Treatment                               |
| --------- | --------------------------------------- |
| Opening   | Fades in and moves 2px, 150ms ease-out. |
| Closing   | Fades out, 100ms ease-in.               |
| Highlight | `bg-accent`, text to `text-foreground`. |
| Sub open  | The sub trigger keeps `bg-accent`.      |
| Disabled  | 50% opacity, pointer events off.        |

## Required tokens

Dropdown Menu reads these CSS variables. The values are Gantry's theme.

```css
@theme inline {
    --color-primary: var(--primary);
    --color-popover: var(--popover);
    --color-popover-foreground: var(--popover-foreground);
    --color-accent: var(--accent);
    --color-border: var(--border);
    --color-destructive: var(--destructive);
    --color-foreground: var(--foreground);
    --color-muted-foreground: var(--muted-foreground);
}

:root {
    --foreground: #171717;
    --card: #fbfbfb;
    --muted-foreground: #171717b0;
    --border: #1717171f;
    --wash: #1717170d;
    --destructive: oklch(0.577 0.245 27.325);
    --popover: var(--card);
    --popover-foreground: var(--foreground);
    --primary: var(--foreground);
    --accent: var(--wash);
}

.dark {
    --foreground: #ececec;
    --card: #1a1a1a;
    --muted-foreground: #ecececa8;
    --border: #ececec24;
    --wash: #ececec12;
    --destructive: oklch(0.704 0.191 22.216);
}
```

## Differences from shadcn

| Topic     | shadcn                         | Gantry                                                 |
| --------- | ------------------------------ | ------------------------------------------------------ |
| Width     | Trigger width, 128px minimum   | 216px, never narrower than the trigger, from Untitled  |
| Items     | 28px, regular weight, `px-1.5` | 28px, `font-medium`, `px-1.5`, as compact as shadcn    |
| Check     | At the end, `pr-8` items       | Before the text, from Untitled                         |
| Icons     | Inherit the text color         | `text-foreground/40`, from Untitled                    |
| Separator | Bleeds to the popup edge       | Full width with 4px above and below                    |
| Submenu   | `alignOffset={-3}`             | `alignOffset={-5}`, first items level                  |
| Animation | Zoom and 8px slide, 100ms      | Fade and 2px slide, 150ms in, 100ms out, from Untitled |
| Icons     | Lucide                         | `@untitledui/icons`                                    |

## Rules

- Do give an icon-only trigger an `aria-label`.
- Do put destructive items last, after a separator.
- Do use a Select, not a menu, to pick a value for a form.
- Do not open the menu on mount.

## Source

`components/ui/dropdown-menu.tsx`

```tsx
import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { Check, ChevronRight } from "@untitledui/icons";
import { cn } from "cn";
import type { ComponentProps } from "react";
import { listItemClassName, listLabelClassName } from "@/components/ui/list-item";

const menuItemClassName = cn(
    listItemClassName,
    "group/dropdown-menu-item text-foreground/80 transition-colors duration-feedback ease-feedback data-highlighted:text-foreground data-inset:ps-7 [&_svg:not([class*='size-'])]:stroke-[2.25px]",
);

const menuPopupClassName =
    "data-[side=bottom]:slide-in-from-top-0.5 data-[side=inline-end]:slide-in-from-left-0.5 data-[side=inline-start]:slide-in-from-right-0.5 data-[side=left]:slide-in-from-right-0.5 data-[side=right]:slide-in-from-left-0.5 data-[side=top]:slide-in-from-bottom-0.5 max-h-(--available-height) min-w-[max(--spacing(32),var(--anchor-width))] origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-lg ring-1 ring-border outline-none data-open:animate-in data-open:duration-quick data-open:ease-standard data-open:fade-in-0 data-closed:animate-out data-closed:duration-feedback data-closed:ease-leave data-closed:fade-out-0";

function DropdownMenu({ ...props }: MenuPrimitive.Root.Props) {
    return <MenuPrimitive.Root data-slot="dropdown-menu" {...props} />;
}

function DropdownMenuPortal({ ...props }: MenuPrimitive.Portal.Props) {
    return <MenuPrimitive.Portal data-slot="dropdown-menu-portal" {...props} />;
}

function DropdownMenuTrigger({ ...props }: MenuPrimitive.Trigger.Props) {
    return <MenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />;
}

function DropdownMenuContent({
    align = "start",
    alignOffset = 0,
    side = "bottom",
    sideOffset = 4,
    className,
    ...props
}: MenuPrimitive.Popup.Props &
    Pick<MenuPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">) {
    return (
        <MenuPrimitive.Portal>
            <MenuPrimitive.Positioner
                className="isolate z-50 outline-none"
                align={align}
                alignOffset={alignOffset}
                side={side}
                sideOffset={sideOffset}
            >
                <MenuPrimitive.Popup
                    data-slot="dropdown-menu-content"
                    className={cn(menuPopupClassName, className)}
                    {...props}
                />
            </MenuPrimitive.Positioner>
        </MenuPrimitive.Portal>
    );
}

function DropdownMenuGroup({ ...props }: MenuPrimitive.Group.Props) {
    return <MenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />;
}

function DropdownMenuLabel({
    className,
    inset,
    ...props
}: MenuPrimitive.GroupLabel.Props & { inset?: boolean }) {
    return (
        <MenuPrimitive.GroupLabel
            data-slot="dropdown-menu-label"
            data-inset={inset}
            className={cn(listLabelClassName, "data-inset:ps-7", className)}
            {...props}
        />
    );
}

function DropdownMenuItem({
    className,
    inset,
    variant = "default",
    ...props
}: MenuPrimitive.Item.Props & {
    inset?: boolean;
    variant?: "default" | "destructive";
}) {
    return (
        <MenuPrimitive.Item
            data-slot="dropdown-menu-item"
            data-inset={inset}
            data-variant={variant}
            className={cn(
                menuItemClassName,
                "data-[variant=destructive]:text-destructive data-[variant=destructive]:data-highlighted:bg-destructive/10 data-[variant=destructive]:*:[svg]:text-destructive!",
                className,
            )}
            {...props}
        />
    );
}

function DropdownMenuSub({ ...props }: MenuPrimitive.SubmenuRoot.Props) {
    return <MenuPrimitive.SubmenuRoot data-slot="dropdown-menu-sub" {...props} />;
}

function DropdownMenuSubTrigger({
    className,
    inset,
    children,
    ...props
}: MenuPrimitive.SubmenuTrigger.Props & { inset?: boolean }) {
    return (
        <MenuPrimitive.SubmenuTrigger
            data-slot="dropdown-menu-sub-trigger"
            data-inset={inset}
            className={cn(
                menuItemClassName,
                "pe-1 data-popup-open:bg-accent data-popup-open:text-foreground",
                className,
            )}
            {...props}
        >
            {children}
            <ChevronRight className="ms-auto rtl:rotate-180" />
        </MenuPrimitive.SubmenuTrigger>
    );
}

function DropdownMenuSubContent({
    align = "start",
    alignOffset = -5,
    side = "right",
    sideOffset = 0,
    className,
    ...props
}: ComponentProps<typeof DropdownMenuContent>) {
    return (
        <DropdownMenuContent
            data-slot="dropdown-menu-sub-content"
            className={cn("w-50 min-w-0", className)}
            align={align}
            alignOffset={alignOffset}
            side={side}
            sideOffset={sideOffset}
            {...props}
        />
    );
}

function DropdownMenuCheckboxItem({
    className,
    children,
    checked,
    inset,
    ...props
}: MenuPrimitive.CheckboxItem.Props & { inset?: boolean }) {
    return (
        <MenuPrimitive.CheckboxItem
            data-slot="dropdown-menu-checkbox-item"
            data-inset={inset}
            className={cn(menuItemClassName, className)}
            checked={checked}
            {...props}
        >
            <MenuPrimitive.CheckboxItemIndicator
                keepMounted
                data-slot="dropdown-menu-checkbox-item-indicator"
                className="flex data-unchecked:invisible"
            >
                <Check className="text-primary" />
            </MenuPrimitive.CheckboxItemIndicator>
            {children}
        </MenuPrimitive.CheckboxItem>
    );
}

function DropdownMenuRadioGroup({ ...props }: MenuPrimitive.RadioGroup.Props) {
    return <MenuPrimitive.RadioGroup data-slot="dropdown-menu-radio-group" {...props} />;
}

function DropdownMenuRadioItem({
    className,
    children,
    inset,
    ...props
}: MenuPrimitive.RadioItem.Props & { inset?: boolean }) {
    return (
        <MenuPrimitive.RadioItem
            data-slot="dropdown-menu-radio-item"
            data-inset={inset}
            className={cn(menuItemClassName, className)}
            {...props}
        >
            <MenuPrimitive.RadioItemIndicator
                keepMounted
                data-slot="dropdown-menu-radio-item-indicator"
                className="flex data-unchecked:invisible"
            >
                <Check className="text-primary" />
            </MenuPrimitive.RadioItemIndicator>
            {children}
        </MenuPrimitive.RadioItem>
    );
}

function DropdownMenuSeparator({ className, ...props }: MenuPrimitive.Separator.Props) {
    return (
        <MenuPrimitive.Separator
            data-slot="dropdown-menu-separator"
            className={cn("-mx-1 my-1 h-px bg-border", className)}
            {...props}
        />
    );
}

function DropdownMenuShortcut({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="dropdown-menu-shortcut"
            className={cn(
                "ms-auto ps-1 pe-1 text-xs font-medium tracking-wide text-muted-foreground",
                className,
            )}
            {...props}
        />
    );
}

export {
    DropdownMenu,
    DropdownMenuPortal,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuItem,
    DropdownMenuCheckboxItem,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuSub,
    DropdownMenuSubTrigger,
    DropdownMenuSubContent,
    menuPopupClassName,
};
```

## Links

- Interactive page: `/components/dropdown-menu`
- Base UI Menu: https://base-ui.com/react/components/menu
- shadcn Dropdown Menu: https://ui.shadcn.com/docs/components/base/dropdown-menu
