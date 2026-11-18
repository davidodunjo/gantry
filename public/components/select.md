---
title: Select
description: Picks one option from a list. A shadcn-compatible Select with the Untitled UI look.
base: base
component: true
---

# Select

Picks one option from a list. Gantry's Select keeps shadcn's ten exports, built on Base UI, and applies Untitled UI's field, popover and check mark in a monochrome theme. The list opens below the field, as Untitled's does.

## Quick reference

```tsx
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

<Select>
    <SelectTrigger className="w-80">
        <SelectValue placeholder="Select team member" />
    </SelectTrigger>
    <SelectContent>
        <SelectItem value="olivia">Olivia Rhye</SelectItem>
        <SelectItem value="phoenix">Phoenix Baker</SelectItem>
    </SelectContent>
</Select>;
```

- The list stays closed until the field is clicked or opened from the keyboard.
- `SelectValue` shows the selected value. Pass `items` to `Select` to show a label instead of a raw value.
- `size` goes on `Select`, and sets both the field and its items. The field matches Input's heights.
- A `<span>` inside an item is supporting text, muted and regular weight.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/select
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/select.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add @base-ui/react @untitledui/icons class-variance-authority cn tw-animate-css
```

2. Add `@import "tw-animate-css";` and the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Save the source in the [Source](#source) section as `components/ui/select.tsx`, and Gantry's `components/ui/list-item.ts` beside it. Every list's items share that file's padding.

4. Update the import paths to match your project.

## Usage

### Labels for values

```tsx
const members = [
    { value: "olivia", label: "Olivia Rhye" },
    { value: "phoenix", label: "Phoenix Baker" },
];

<Select items={members}>
    <SelectTrigger>
        <SelectValue placeholder="Select team member" />
    </SelectTrigger>
    <SelectContent>
        {members.map((member) => (
            <SelectItem key={member.value} value={member.value}>
                {member.label}
            </SelectItem>
        ))}
    </SelectContent>
</Select>;
```

### Field with label and hint

`required` on `Select` marks the trigger `aria-required`, and Gantry's Label adds the `*` on its own.

```tsx
<div className="grid w-80 gap-1.5">
    <Label htmlFor="member">Team member</Label>
    <Select required>
        <SelectTrigger id="member">
            <SelectValue placeholder="Select team member" />
        </SelectTrigger>
        <SelectContent>
            <SelectItem value="Olivia Rhye">
                Olivia Rhye<span>@olivia</span>
            </SelectItem>
        </SelectContent>
    </Select>
    <p className="text-sm text-muted-foreground">This is a hint text to help user.</p>
</div>
```

### Invalid

```tsx
<SelectTrigger aria-invalid>
    <SelectValue placeholder="Select team member" />
</SelectTrigger>
```

### Groups

```tsx
<SelectContent>
    <SelectGroup>
        <SelectLabel>Design</SelectLabel>
        <SelectItem value="olivia">Olivia Rhye</SelectItem>
    </SelectGroup>
    <SelectSeparator />
    <SelectGroup>
        <SelectLabel>Engineering</SelectLabel>
        <SelectItem value="phoenix">Phoenix Baker</SelectItem>
    </SelectGroup>
</SelectContent>
```

### Over the field

`alignItemWithTrigger` places the selected item over the field, as macOS menus do.

```tsx
<SelectContent alignItemWithTrigger>...</SelectContent>
```

## API reference

### Select

Accepts every prop of Base UI's `Select.Root`.

| Prop            | Type                                              | Default     | Description                           |
| --------------- | ------------------------------------------------- | ----------- | ------------------------------------- |
| `size`          | `"default" \| "md" \| "lg"`                       | `"default"` | Field and item size.                  |
| `value`         | `any`                                             | none        | Controlled value.                     |
| `defaultValue`  | `any`                                             | none        | Initial uncontrolled value.           |
| `onValueChange` | `(value, details) => void`                        | none        | Called when the value changes.        |
| `items`         | `Record<string, ReactNode> \| { value, label }[]` | none        | Labels shown by `SelectValue`.        |
| `multiple`      | `boolean`                                         | `false`     | Allows several values.                |
| `required`      | `boolean`                                         | `false`     | Requires a value before submit.       |
| `disabled`      | `boolean`                                         | `false`     | Disables the field.                   |
| `name`          | `string`                                          | none        | Field name for form submission.       |
| `modal`         | `boolean`                                         | `true`      | Locks page scroll while open.         |
| `open`          | `boolean`                                         | none        | Controlled open state.                |
| `onOpenChange`  | `(open, details) => void`                         | none        | Called when the list opens or closes. |

### SelectTrigger

Accepts every prop of Base UI's `Select.Trigger`.

| Prop        | Type     | Default | Description                                |
| ----------- | -------- | ------- | ------------------------------------------ |
| `className` | `string` | none    | Merged last, so its classes win conflicts. |

### SelectValue

Accepts every prop of Base UI's `Select.Value`. `placeholder` shows while nothing is selected.

### SelectContent

Accepts every prop of Base UI's `Select.Popup`.

| Prop                   | Type                                     | Default    | Description                              |
| ---------------------- | ---------------------------------------- | ---------- | ---------------------------------------- |
| `side`                 | `"top" \| "bottom" \| "left" \| "right"` | `"bottom"` | Side of the field.                       |
| `sideOffset`           | `number`                                 | `4`        | Pixels from the field.                   |
| `align`                | `"start" \| "center" \| "end"`           | `"start"`  | Alignment on the field's edge.           |
| `alignOffset`          | `number`                                 | `0`        | Pixels along the edge.                   |
| `alignItemWithTrigger` | `boolean`                                | `false`    | Places the selected item over the field. |

### SelectItem

Accepts every prop of Base UI's `Select.Item`.

| Prop       | Type      | Default | Description                  |
| ---------- | --------- | ------- | ---------------------------- |
| `value`    | `any`     | none    | The value this item selects. |
| `label`    | `string`  | none    | Text for typeahead.          |
| `disabled` | `boolean` | `false` | Dims the item and skips it.  |

### SelectGroup, SelectLabel, SelectSeparator, SelectScrollUpButton, SelectScrollDownButton

Accept every prop of the matching Base UI part. The scroll buttons render inside `SelectContent` already.

### Attributes

| Attribute                    | Set on  | Effect                                  |
| ---------------------------- | ------- | --------------------------------------- |
| `data-slot="select-trigger"` | Trigger | Set automatically.                      |
| `data-slot="select-content"` | Popup   | Set automatically.                      |
| `data-slot="select-item"`    | Item    | Set automatically.                      |
| `data-size`                  | Trigger | The field size.                         |
| `data-list-size`             | Popup   | The size its items read.                |
| `data-placeholder`           | Trigger | Present with no value. Mutes the text.  |
| `data-popup-open`            | Trigger | Present while open. Turns the chevron.  |
| `data-highlighted`           | Item    | Present under the pointer or keyboard.  |
| `data-selected`              | Item    | Present on the chosen item.             |
| `data-side`                  | Popup   | The side it landed on after collisions. |

## Variants

Select has no variants.

## Sizes

| Size      | Height | Text | Padding        | Chevron |
| --------- | ------ | ---- | -------------- | ------- |
| `default` | 36px   | 14px | 12px, 10px end | 16px    |
| `md`      | 40px   | 16px | 12px           | 16px    |
| `lg`      | 44px   | 16px | 14px           | 20px    |

Items are 8px shorter than the field: 28px with 14px text at `default`, 32px with 16px text at `md`, and 36px with 16px text at `lg`. The size lives on the root, so the field and its list always match.

## Anatomy

| Part       | Value                                                                    | Purpose                  |
| ---------- | ------------------------------------------------------------------------ | ------------------------ |
| Field      | `rounded-lg`, `bg-card`, `ring-1 ring-input ring-inset`, `shadow-xs`     | Shows the value.         |
| Value      | `font-medium text-foreground`, placeholder `text-muted-foreground`       | Selected label.          |
| Chevron    | `text-foreground/40`, turns 180° while open                              | Open affordance.         |
| Popup      | `rounded-lg`, `bg-popover`, `ring-1 ring-border`, `shadow-lg`, 256px max | The list.                |
| Item       | `px-1.5 py-1`, `rounded-md`, `text-sm font-medium`                       | One option.              |
| Supporting | `<span>`, `font-normal text-muted-foreground`                            | Second line of detail.   |
| Check      | 16px, `stroke-[2.25px]`, `text-primary`                                  | Marks the selected item. |

## States

| State     | Treatment                                                                       |
| --------- | ------------------------------------------------------------------------------- |
| Open      | 2px `ring-ring` on the field. The popup fades in and moves 2px, 150ms ease-out. |
| Closing   | Fades out, 100ms ease-in.                                                       |
| Highlight | `bg-accent` on the item.                                                        |
| Selected  | `bg-accent` and a check mark.                                                   |
| Focus     | 2px `ring-ring` on the field.                                                   |
| Invalid   | `ring-destructive/40`, full `ring-destructive` on focus.                        |
| Disabled  | `bg-secondary`, muted text, `cursor-not-allowed`.                               |

## Required tokens

Select reads these CSS variables. The values are Gantry's theme.

```css
@theme inline {
    --color-primary: var(--primary);
    --color-card: var(--card);
    --color-popover: var(--popover);
    --color-popover-foreground: var(--popover-foreground);
    --color-secondary: var(--secondary);
    --color-accent: var(--accent);
    --color-input: var(--input);
    --color-border: var(--border);
    --color-ring: var(--ring);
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
    --secondary: var(--wash);
    --accent: var(--wash);
    --input: color-mix(in srgb, var(--foreground) 18%, transparent);
    --ring: var(--muted-foreground);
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

| Topic      | shadcn                            | Gantry                                                 |
| ---------- | --------------------------------- | ------------------------------------------------------ |
| Placement  | Selected item over the field      | Below the field, 4px away, from Untitled               |
| Size       | `size` on `SelectTrigger`         | `size` on `Select`, so items follow the field          |
| Field      | 32px, border, `bg-transparent`    | 36px to 44px, inset ring, `bg-card`, `shadow-xs`       |
| Sizes      | `sm`, `default`                   | `default`, `md`, `lg`, matching Input                  |
| Open state | None on the field                 | 2px ring and a turning chevron                         |
| Check      | Absolute at the end, `pr-8` items | In the flow at the end, from Untitled                  |
| Items      | 28px, regular weight              | 28px, `font-medium`, supporting `<span>` text          |
| Animation  | Zoom and 8px slide, 100ms         | Fade and 2px slide, 150ms in, 100ms out, from Untitled |
| Icons      | Lucide                            | `@untitledui/icons`                                    |

## Rules

- Do give every select a visible label or an `aria-label` on the trigger.
- Do keep options to one line, with supporting text in a `<span>`.
- Do use Radio Group for five or fewer options that should stay visible.
- Do not open the list on mount.

## Source

`components/ui/select.tsx`

```tsx
import { Select as SelectPrimitive } from "@base-ui/react/select";
import { Check, ChevronDown, ChevronUp } from "@untitledui/icons";
import { cva } from "class-variance-authority";
import { cn } from "cn";
import { type ComponentProps, createContext, use } from "react";
import { listItemClassName, listLabelClassName } from "@/components/ui/list-item";

type SelectSize = "default" | "md" | "lg";

const SelectSizeContext = createContext<SelectSize>("default");

function Select<Value, Multiple extends boolean | undefined = false>({
    size = "default",
    ...props
}: SelectPrimitive.Root.Props<Value, Multiple> & { size?: SelectSize }) {
    return (
        <SelectSizeContext value={size}>
            <SelectPrimitive.Root {...props} />
        </SelectSizeContext>
    );
}

function SelectGroup({ className, ...props }: SelectPrimitive.Group.Props) {
    return (
        <SelectPrimitive.Group
            data-slot="select-group"
            className={cn("scroll-my-1", className)}
            {...props}
        />
    );
}

function SelectValue({ className, ...props }: SelectPrimitive.Value.Props) {
    return (
        <SelectPrimitive.Value
            data-slot="select-value"
            className={cn("flex-1 truncate text-left", className)}
            {...props}
        />
    );
}

const selectTriggerVariants = cva(
    "group/select-trigger flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-lg bg-card font-medium text-foreground shadow-xs ring-1 ring-input transition-shadow duration-feedback ease-feedback outline-none select-none ring-inset focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:bg-secondary disabled:text-muted-foreground aria-invalid:ring-destructive/40 aria-invalid:focus-visible:ring-destructive data-placeholder:font-normal data-placeholder:text-muted-foreground data-popup-open:ring-2 data-popup-open:ring-ring [&_svg]:pointer-events-none [&_svg]:shrink-0",
    {
        variants: {
            size: {
                default: "h-9 ps-3 pe-2.5 text-sm",
                md: "h-10 px-3 text-base",
                lg: "h-11 px-3.5 text-base",
            },
        },
        defaultVariants: {
            size: "default",
        },
    },
);

function SelectTrigger({ className, children, ...props }: SelectPrimitive.Trigger.Props) {
    const size = use(SelectSizeContext);

    return (
        <SelectPrimitive.Trigger
            data-slot="select-trigger"
            data-size={size}
            className={cn(selectTriggerVariants({ size }), className)}
            {...props}
        >
            {children}
            <SelectPrimitive.Icon
                render={
                    <ChevronDown
                        className={cn(
                            "text-foreground/40 transition-transform duration-quick ease-standard group-data-popup-open/select-trigger:rotate-180",
                            size === "lg" ? "size-5" : "size-4 stroke-[2.25px]",
                        )}
                    />
                }
            />
        </SelectPrimitive.Trigger>
    );
}

function SelectContent({
    className,
    children,
    side = "bottom",
    sideOffset = 4,
    align = "start",
    alignOffset = 0,
    alignItemWithTrigger = false,
    ...props
}: SelectPrimitive.Popup.Props &
    Pick<
        SelectPrimitive.Positioner.Props,
        "align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger"
    >) {
    const size = use(SelectSizeContext);

    return (
        <SelectPrimitive.Portal>
            <SelectPrimitive.Positioner
                side={side}
                sideOffset={sideOffset}
                align={align}
                alignOffset={alignOffset}
                alignItemWithTrigger={alignItemWithTrigger}
                className="isolate z-50"
            >
                <SelectPrimitive.Popup
                    data-slot="select-content"
                    data-list-size={size}
                    className={cn(
                        "data-[side=bottom]:slide-in-from-top-0.5 data-[side=top]:slide-in-from-bottom-0.5 relative max-h-[min(var(--available-height),--spacing(64))] w-(--anchor-width) origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover text-popover-foreground shadow-lg ring-1 ring-border outline-none data-open:animate-in data-open:duration-quick data-open:ease-standard data-open:fade-in-0 data-closed:animate-out data-closed:duration-feedback data-closed:ease-leave data-closed:fade-out-0",
                        className,
                    )}
                    {...props}
                >
                    <SelectScrollUpButton />
                    <SelectPrimitive.List className="flex flex-col p-1">
                        {children}
                    </SelectPrimitive.List>
                    <SelectScrollDownButton />
                </SelectPrimitive.Popup>
            </SelectPrimitive.Positioner>
        </SelectPrimitive.Portal>
    );
}

function SelectLabel({ className, ...props }: SelectPrimitive.GroupLabel.Props) {
    return (
        <SelectPrimitive.GroupLabel
            data-slot="select-label"
            className={cn(listLabelClassName, className)}
            {...props}
        />
    );
}

function SelectItem({ className, children, ...props }: SelectPrimitive.Item.Props) {
    return (
        <SelectPrimitive.Item
            data-slot="select-item"
            className={cn(listItemClassName, "text-foreground data-selected:bg-accent", className)}
            {...props}
        >
            <SelectPrimitive.ItemText className="flex min-w-0 flex-1 items-center gap-2 truncate [&_span]:font-normal [&_span]:text-muted-foreground">
                {children}
            </SelectPrimitive.ItemText>
            <SelectPrimitive.ItemIndicator
                render={<span data-slot="select-item-indicator" className="ms-auto flex" />}
            >
                <Check className="stroke-[2.25px] text-primary" />
            </SelectPrimitive.ItemIndicator>
        </SelectPrimitive.Item>
    );
}

function SelectSeparator({ className, ...props }: SelectPrimitive.Separator.Props) {
    return (
        <SelectPrimitive.Separator
            data-slot="select-separator"
            className={cn("pointer-events-none -mx-1 my-1 h-px bg-border", className)}
            {...props}
        />
    );
}

function SelectScrollUpButton({
    className,
    ...props
}: ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) {
    return (
        <SelectPrimitive.ScrollUpArrow
            data-slot="select-scroll-up-button"
            className={cn(
                "top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 text-foreground/40 [&_svg]:size-4",
                className,
            )}
            {...props}
        >
            <ChevronUp />
        </SelectPrimitive.ScrollUpArrow>
    );
}

function SelectScrollDownButton({
    className,
    ...props
}: ComponentProps<typeof SelectPrimitive.ScrollDownArrow>) {
    return (
        <SelectPrimitive.ScrollDownArrow
            data-slot="select-scroll-down-button"
            className={cn(
                "bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 text-foreground/40 [&_svg]:size-4",
                className,
            )}
            {...props}
        >
            <ChevronDown />
        </SelectPrimitive.ScrollDownArrow>
    );
}

export {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectScrollDownButton,
    SelectScrollUpButton,
    SelectSeparator,
    SelectTrigger,
    SelectValue,
    selectTriggerVariants,
};
```

## Links

- Interactive page: `/components/select`
- Base UI Select: https://base-ui.com/react/components/select
- shadcn Select: https://ui.shadcn.com/docs/components/base/select
