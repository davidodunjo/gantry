---
title: Combobox
description: Searches a list and picks an option. A shadcn-compatible Combobox with the Untitled UI look.
base: base
component: true
---

# Combobox

Searches a list and picks an option. Gantry's Combobox keeps shadcn's sixteen exports, built on Base UI, and applies Untitled UI's search field with a leading search icon, shared popover and check mark in a monochrome theme. It matches Gantry's Select, so the two sit together in a form.

## Quick reference

```tsx
import {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
} from "@/components/ui/combobox";

const members = ["Olivia Rhye", "Phoenix Baker", "Lana Steiner"];

<Combobox items={members}>
    <ComboboxInput placeholder="Search team members" aria-label="Team member" />
    <ComboboxContent>
        <ComboboxEmpty>No members found.</ComboboxEmpty>
        <ComboboxList>
            {(member) => (
                <ComboboxItem key={member} value={member}>
                    {member}
                </ComboboxItem>
            )}
        </ComboboxList>
    </ComboboxContent>
</Combobox>;
```

- The list opens when the user types, presses the down arrow or clicks the chevron.
- `items` drives filtering. `ComboboxList` takes a function that renders each match.
- `size` goes on `Combobox`, and sets both the field and its items. The field matches Input's and Select's heights.
- `showClear` adds a clear button once a value is chosen.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/combobox
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/combobox.json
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

3. Save the source in the [Source](#source) section as `components/ui/combobox.tsx`, and Gantry's `components/ui/list-item.ts` beside it. Every list's items share that file's padding.

4. Update the import paths to match your project.

## Usage

### Clear button

```tsx
<ComboboxInput showClear placeholder="Search team members" aria-label="Team member" />
```

### Objects

```tsx
const members = [
    { value: "olivia", label: "Olivia Rhye" },
    { value: "phoenix", label: "Phoenix Baker" },
];

<Combobox items={members}>
    <ComboboxInput placeholder="Search" aria-label="Team member" />
    <ComboboxContent>
        <ComboboxList>
            {(member) => (
                <ComboboxItem key={member.value} value={member}>
                    {member.label}
                </ComboboxItem>
            )}
        </ComboboxList>
    </ComboboxContent>
</Combobox>;
```

### Supporting text

A `<span>` inside an item is muted and regular weight.

```tsx
<ComboboxItem value={member}>
    {member.name}
    <span>{member.handle}</span>
</ComboboxItem>
```

### Multiple with chips

```tsx
const anchor = useComboboxAnchor();

<Combobox items={members} multiple>
    <ComboboxChips ref={anchor}>
        <ComboboxValue>
            {(values: string[]) =>
                values.map((value) => <ComboboxChip key={value}>{value}</ComboboxChip>)
            }
        </ComboboxValue>
        <ComboboxChipsInput placeholder="Add member" />
    </ComboboxChips>
    <ComboboxContent anchor={anchor}>
        <ComboboxList>
            {(member) => (
                <ComboboxItem key={member} value={member}>
                    {member}
                </ComboboxItem>
            )}
        </ComboboxList>
    </ComboboxContent>
</Combobox>;
```

## API reference

### Combobox

Accepts every prop of Base UI's `Combobox.Root`.

| Prop            | Type                        | Default     | Description                            |
| --------------- | --------------------------- | ----------- | -------------------------------------- |
| `size`          | `"default" \| "md" \| "lg"` | `"default"` | Field and item size.                   |
| `items`         | `readonly any[]`            | none        | Options to filter and render.          |
| `value`         | `any`                       | none        | Controlled value.                      |
| `defaultValue`  | `any`                       | none        | Initial uncontrolled value.            |
| `onValueChange` | `(value, details) => void`  | none        | Called when the value changes.         |
| `multiple`      | `boolean`                   | `false`     | Allows several values, shown as chips. |
| `disabled`      | `boolean`                   | `false`     | Disables the field.                    |
| `required`      | `boolean`                   | `false`     | Requires a value before submit.        |
| `name`          | `string`                    | none        | Field name for form submission.        |

### ComboboxInput

Accepts every prop of Base UI's `Combobox.Input`. Its size comes from `Combobox`.

| Prop          | Type      | Default | Description                               |
| ------------- | --------- | ------- | ----------------------------------------- |
| `showTrigger` | `boolean` | `true`  | Shows the chevron that opens the list.    |
| `showClear`   | `boolean` | `false` | Shows a clear button once a value is set. |
| `className`   | `string`  | none    | Applied to the field wrapper.             |

### ComboboxContent

Accepts every prop of Base UI's `Combobox.Popup`, plus `side` (`"bottom"`), `sideOffset` (`4`), `align` (`"start"`), `alignOffset` (`0`) and `anchor`.

### ComboboxList, ComboboxItem, ComboboxEmpty

`ComboboxList` takes a render function or children. `ComboboxItem` takes `value` and `disabled`. `ComboboxEmpty` shows when nothing matches.

### ComboboxGroup, ComboboxLabel, ComboboxCollection, ComboboxSeparator

Accept every prop of the matching Base UI part.

### ComboboxChips, ComboboxChip, ComboboxChipsInput, ComboboxValue, useComboboxAnchor

Build a multiple-value field. `ComboboxChip` takes `showRemove` (default `true`). `useComboboxAnchor` returns a ref to anchor the popup to the chips.

### ComboboxTrigger, ComboboxClear

`ComboboxInput` renders both. Use them only in a custom composition.

### Attributes

| Attribute                      | Set on  | Effect                                 |
| ------------------------------ | ------- | -------------------------------------- |
| `data-slot="combobox-input"`   | Field   | Set automatically.                     |
| `data-slot="combobox-content"` | Popup   | Set automatically.                     |
| `data-slot="combobox-item"`    | Item    | Set automatically.                     |
| `data-size`                    | Field   | The field size.                        |
| `data-list-size`               | Popup   | The size its items read.               |
| `data-popup-open`              | Trigger | Present while open. Turns the chevron. |
| `data-highlighted`             | Item    | Present under the pointer or keyboard. |
| `data-selected`                | Item    | Present on the chosen item.            |
| `data-empty`                   | Popup   | Present when nothing matches.          |

## Variants

Combobox has no variants.

## Sizes

| Size      | Height | Text | Search icon |
| --------- | ------ | ---- | ----------- |
| `default` | 36px   | 14px | 16px        |
| `md`      | 40px   | 16px | 20px        |
| `lg`      | 44px   | 16px | 20px        |

Items are 8px shorter than the field: 28px with 14px text at `default`, 32px with 16px text at `md`, and 36px with 16px text at `lg`. The size lives on the root, so the field and its list always match.

## Anatomy

| Part    | Value                                                                    | Purpose                  |
| ------- | ------------------------------------------------------------------------ | ------------------------ |
| Field   | `rounded-lg`, `bg-card`, `ring-1 ring-input ring-inset`, `shadow-xs`     | Holds the input.         |
| Search  | `SearchLg`, `text-foreground/40`                                         | Marks a search field.    |
| Input   | `font-medium`, placeholder `font-normal text-muted-foreground`           | Query and value.         |
| Chevron | 28px button, turns 180° while open                                       | Opens the list.          |
| Popup   | `rounded-lg`, `bg-popover`, `ring-1 ring-border`, `shadow-lg`, 256px max | The list.                |
| Item    | `px-1.5 py-1`, `rounded-md`, `text-sm font-medium`                       | One option.              |
| Check   | 16px, `text-primary`, at the end                                         | Marks the chosen item.   |
| Chip    | 24px, `rounded-md`, `ring-1 ring-input`, `text-xs font-medium`           | One value when multiple. |

## States

| State     | Treatment                                                |
| --------- | -------------------------------------------------------- |
| Focus     | 2px `ring-ring` on the field.                            |
| Open      | The popup fades in and moves 2px, 150ms ease-out.        |
| Closing   | Fades out, 100ms ease-in.                                |
| Highlight | `bg-accent` on the item.                                 |
| Empty     | `ComboboxEmpty` text, centred and muted.                 |
| Invalid   | `ring-destructive/40`, full `ring-destructive` on focus. |
| Disabled  | `bg-secondary`, muted text, `cursor-not-allowed`.        |

## Required tokens

Combobox reads these CSS variables. The values are Gantry's theme.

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

| Topic  | shadcn                               | Gantry                                                   |
| ------ | ------------------------------------ | -------------------------------------------------------- |
| Field  | Built on Input Group, 32px, border   | Base UI `InputGroup`, 36–44px, inset ring, `shadow-xs`   |
| Search | None                                 | Leading `SearchLg` icon, from Untitled                   |
| Sizes  | None                                 | `default`, `md`, `lg`, matching Select                   |
| Popup  | 6px away, translucent blur           | 4px away, solid `bg-popover`, `shadow-lg`, from Untitled |
| Items  | 28px, regular weight, check absolute | 28px, `font-medium`, check in the flow, as Select        |
| Chips  | `bg-muted`, 21px                     | Outline chips, 24px                                      |
| Icons  | Lucide                               | `@untitledui/icons`                                      |

## Rules

- Do give the input a visible label or an `aria-label`.
- Do add `ComboboxEmpty` so an empty search says so.
- Do use Select when the list is short enough to scan without searching.
- Do not open the list on mount.

## Source

`components/ui/combobox.tsx`

```tsx
import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox";
import { Check, ChevronDown, SearchLg, XClose } from "@untitledui/icons";
import { cva } from "class-variance-authority";
import { cn } from "cn";
import { type ComponentPropsWithRef, createContext, use, useRef } from "react";
import { listItemClassName, listLabelClassName } from "@/components/ui/list-item";

type ComboboxSize = "default" | "md" | "lg";

const ComboboxSizeContext = createContext<ComboboxSize>("default");

function Combobox<Value, Multiple extends boolean | undefined = false>({
    size = "default",
    ...props
}: ComboboxPrimitive.Root.Props<Value, Multiple> & { size?: ComboboxSize }) {
    return (
        <ComboboxSizeContext value={size}>
            <ComboboxPrimitive.Root {...props} />
        </ComboboxSizeContext>
    );
}

function ComboboxValue({ ...props }: ComboboxPrimitive.Value.Props) {
    return <ComboboxPrimitive.Value data-slot="combobox-value" {...props} />;
}

function ComboboxTrigger({ className, children, ...props }: ComboboxPrimitive.Trigger.Props) {
    return (
        <ComboboxPrimitive.Trigger
            data-slot="combobox-trigger"
            className={cn(
                "group/combobox-trigger flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-foreground/40 transition-colors duration-feedback ease-feedback hover:text-foreground/55 focus-visible:outline-2 focus-visible:outline-ring disabled:pointer-events-none",
                className,
            )}
            {...props}
        >
            {children}
            <ChevronDown className="size-4 stroke-[2.25px] transition-transform duration-quick ease-standard group-data-popup-open/combobox-trigger:rotate-180" />
        </ComboboxPrimitive.Trigger>
    );
}

function ComboboxClear({ className, ...props }: ComboboxPrimitive.Clear.Props) {
    return (
        <ComboboxPrimitive.Clear
            data-slot="combobox-clear"
            aria-label="Clear"
            className={cn(
                "flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-foreground/40 transition-colors duration-feedback ease-feedback hover:text-foreground/55 focus-visible:outline-2 focus-visible:outline-ring",
                className,
            )}
            {...props}
        >
            <XClose className="size-4 stroke-[2.25px]" />
        </ComboboxPrimitive.Clear>
    );
}

const comboboxInputVariants = cva(
    "flex w-full min-w-0 items-center gap-2 rounded-lg bg-card text-foreground shadow-xs ring-1 ring-input transition-shadow duration-feedback ease-feedback ring-inset focus-within:ring-2 focus-within:ring-ring has-disabled:cursor-not-allowed has-disabled:bg-secondary has-disabled:text-muted-foreground has-aria-invalid:ring-destructive/40 has-aria-invalid:focus-within:ring-destructive [&>svg]:pointer-events-none [&>svg]:shrink-0 [&>svg]:text-foreground/40",
    {
        variants: {
            size: {
                default: "h-9 ps-3 pe-1 text-sm [&>svg]:size-4 [&>svg]:stroke-[2.25px]",
                md: "h-10 ps-3 pe-1.5 text-base [&>svg]:size-5",
                lg: "h-11 ps-3.5 pe-2 text-base [&>svg]:size-5",
            },
        },
        defaultVariants: {
            size: "default",
        },
    },
);

function ComboboxInput({
    className,
    children,
    disabled = false,
    showTrigger = true,
    showClear = false,
    ...props
}: ComboboxPrimitive.Input.Props & { showTrigger?: boolean; showClear?: boolean }) {
    const size = use(ComboboxSizeContext);

    return (
        <ComboboxPrimitive.InputGroup
            data-slot="combobox-input"
            data-size={size}
            className={cn(comboboxInputVariants({ size }), className)}
        >
            <SearchLg aria-hidden="true" />
            <ComboboxPrimitive.Input
                disabled={disabled}
                className="h-full min-w-0 flex-1 bg-transparent font-medium outline-none placeholder:font-normal placeholder:text-muted-foreground disabled:cursor-not-allowed"
                {...props}
            />
            {showClear && <ComboboxClear disabled={disabled} />}
            {showTrigger && <ComboboxTrigger disabled={disabled} />}
            {children}
        </ComboboxPrimitive.InputGroup>
    );
}

function ComboboxContent({
    className,
    side = "bottom",
    sideOffset = 4,
    align = "start",
    alignOffset = 0,
    anchor,
    ...props
}: ComboboxPrimitive.Popup.Props &
    Pick<
        ComboboxPrimitive.Positioner.Props,
        "side" | "align" | "sideOffset" | "alignOffset" | "anchor"
    >) {
    const size = use(ComboboxSizeContext);

    return (
        <ComboboxPrimitive.Portal>
            <ComboboxPrimitive.Positioner
                side={side}
                sideOffset={sideOffset}
                align={align}
                alignOffset={alignOffset}
                anchor={anchor}
                className="isolate z-50"
            >
                <ComboboxPrimitive.Popup
                    data-slot="combobox-content"
                    data-list-size={size}
                    className={cn(
                        "group/combobox-content data-[side=bottom]:slide-in-from-top-0.5 data-[side=top]:slide-in-from-bottom-0.5 relative max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) overflow-hidden rounded-lg bg-popover text-popover-foreground shadow-lg ring-1 ring-border outline-none data-open:animate-in data-open:duration-quick data-open:ease-standard data-open:fade-in-0 data-closed:animate-out data-closed:duration-feedback data-closed:ease-leave data-closed:fade-out-0",
                        className,
                    )}
                    {...props}
                />
            </ComboboxPrimitive.Positioner>
        </ComboboxPrimitive.Portal>
    );
}

function ComboboxList({ className, ...props }: ComboboxPrimitive.List.Props) {
    return (
        <ComboboxPrimitive.List
            data-slot="combobox-list"
            className={cn(
                "flex max-h-[min(--spacing(64),var(--available-height))] scroll-py-1 flex-col overflow-y-auto overscroll-contain p-1 data-empty:p-0",
                className,
            )}
            {...props}
        />
    );
}

function ComboboxItem({ className, children, ...props }: ComboboxPrimitive.Item.Props) {
    return (
        <ComboboxPrimitive.Item
            data-slot="combobox-item"
            className={cn(
                listItemClassName,
                "shrink-0 text-foreground data-selected:bg-accent [&_span]:font-normal [&_span]:text-muted-foreground",
                className,
            )}
            {...props}
        >
            {children}
            <ComboboxPrimitive.ItemIndicator
                render={<span data-slot="combobox-item-indicator" className="ms-auto flex" />}
            >
                <Check className="stroke-[2.25px] text-primary" />
            </ComboboxPrimitive.ItemIndicator>
        </ComboboxPrimitive.Item>
    );
}

function ComboboxGroup({ className, ...props }: ComboboxPrimitive.Group.Props) {
    return (
        <ComboboxPrimitive.Group
            data-slot="combobox-group"
            className={cn("flex flex-col", className)}
            {...props}
        />
    );
}

function ComboboxLabel({ className, ...props }: ComboboxPrimitive.GroupLabel.Props) {
    return (
        <ComboboxPrimitive.GroupLabel
            data-slot="combobox-label"
            className={cn(listLabelClassName, className)}
            {...props}
        />
    );
}

function ComboboxCollection({ ...props }: ComboboxPrimitive.Collection.Props) {
    return <ComboboxPrimitive.Collection data-slot="combobox-collection" {...props} />;
}

function ComboboxEmpty({ className, ...props }: ComboboxPrimitive.Empty.Props) {
    return (
        <ComboboxPrimitive.Empty
            data-slot="combobox-empty"
            className={cn(
                "hidden w-full justify-center py-3 text-center text-sm text-muted-foreground group-data-empty/combobox-content:flex",
                className,
            )}
            {...props}
        />
    );
}

function ComboboxSeparator({ className, ...props }: ComboboxPrimitive.Separator.Props) {
    return (
        <ComboboxPrimitive.Separator
            data-slot="combobox-separator"
            className={cn("-mx-1 my-1 h-px shrink-0 bg-border", className)}
            {...props}
        />
    );
}

function ComboboxChips({
    className,
    ...props
}: ComponentPropsWithRef<typeof ComboboxPrimitive.Chips> & ComboboxPrimitive.Chips.Props) {
    return (
        <ComboboxPrimitive.Chips
            data-slot="combobox-chips"
            className={cn(
                "flex min-h-9 w-full flex-wrap items-center gap-1.5 rounded-lg bg-card px-2 py-1.5 text-sm shadow-xs ring-1 ring-input transition-shadow duration-feedback ease-feedback ring-inset focus-within:ring-2 focus-within:ring-ring has-aria-invalid:ring-destructive/40",
                className,
            )}
            {...props}
        />
    );
}

function ComboboxChip({
    className,
    children,
    showRemove = true,
    ...props
}: ComboboxPrimitive.Chip.Props & { showRemove?: boolean }) {
    return (
        <ComboboxPrimitive.Chip
            data-slot="combobox-chip"
            className={cn(
                "flex h-6 w-fit items-center gap-1 rounded-md bg-card ps-1.5 pe-1.5 text-xs font-medium whitespace-nowrap text-foreground/80 ring-1 ring-input ring-inset has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50 has-data-[slot=combobox-chip-remove]:pe-0.5 data-highlighted:bg-accent",
                className,
            )}
            {...props}
        >
            {children}
            {showRemove && (
                <ComboboxPrimitive.ChipRemove
                    data-slot="combobox-chip-remove"
                    aria-label="Remove"
                    className="flex size-4 cursor-pointer items-center justify-center rounded-sm text-foreground/40 transition-colors duration-feedback ease-feedback hover:text-foreground/55"
                >
                    <XClose className="size-3 stroke-[2.5px]" />
                </ComboboxPrimitive.ChipRemove>
            )}
        </ComboboxPrimitive.Chip>
    );
}

function ComboboxChipsInput({ className, ...props }: ComboboxPrimitive.Input.Props) {
    return (
        <ComboboxPrimitive.Input
            data-slot="combobox-chip-input"
            className={cn(
                "min-w-16 flex-1 bg-transparent px-1 outline-none placeholder:text-muted-foreground",
                className,
            )}
            {...props}
        />
    );
}

function useComboboxAnchor() {
    return useRef<HTMLDivElement | null>(null);
}

export {
    Combobox,
    ComboboxInput,
    ComboboxContent,
    ComboboxList,
    ComboboxItem,
    ComboboxGroup,
    ComboboxLabel,
    ComboboxCollection,
    ComboboxEmpty,
    ComboboxSeparator,
    ComboboxChips,
    ComboboxChip,
    ComboboxChipsInput,
    ComboboxTrigger,
    ComboboxValue,
    useComboboxAnchor,
    comboboxInputVariants,
};
```

## Links

- Interactive page: `/components/combobox`
- Base UI Combobox: https://base-ui.com/react/components/combobox
- shadcn Combobox: https://ui.shadcn.com/docs/components/base/combobox
