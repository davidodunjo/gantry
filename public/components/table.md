---
title: Table
description: Lays out rows of data in columns. A shadcn-compatible Table with the Untitled UI look.
base: base
component: true
---

# Table

Lays out rows of data in columns. Gantry's Table keeps shadcn's eight exports and applies Untitled UI's table card: a rounded card with a ring and `shadow-xs`, a tinted header row of small muted labels, and roomy cells in two sizes.

## Quick reference

```tsx
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

<Table>
    <TableHeader>
        <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Role</TableHead>
        </TableRow>
    </TableHeader>
    <TableBody>
        <TableRow>
            <TableCell className="font-medium text-foreground">Olivia Rhye</TableCell>
            <TableCell>Product Designer</TableCell>
        </TableRow>
    </TableBody>
</Table>;
```

- `Table` wraps the `<table>` in the card, which scrolls sideways when the columns do not fit.
- `size` on `Table` sets the cell padding for every part.
- Body text is muted. Give the key column `font-medium text-foreground`.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/table
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/table.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add cn
```

2. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Save the source in the [Source](#source) section as `components/ui/table.tsx`.

4. Update the import paths to match your project.

## Usage

### Selection

A cell holding a Checkbox shrinks to fit it.

```tsx
<TableRow data-selected={selected || undefined}>
    <TableCell>
        <Checkbox aria-label="Select row" checked={selected} onCheckedChange={setSelected} />
    </TableCell>
    ...
</TableRow>
```

### Larger

```tsx
<Table size="md">...</Table>
```

### Footer and caption

```tsx
<Table>
    <TableCaption>Members of the design team.</TableCaption>
    ...
    <TableFooter>
        <TableRow>
            <TableCell colSpan={2}>4 members</TableCell>
        </TableRow>
    </TableFooter>
</Table>
```

## API reference

### Table

Accepts every native `<table>` attribute. `className` goes on the `<table>`, not the card.

| Prop        | Type                | Default     | Description                                |
| ----------- | ------------------- | ----------- | ------------------------------------------ |
| `size`      | `"default" \| "md"` | `"default"` | Cell padding and header height.            |
| `className` | `string`            | none        | Merged last, so its classes win conflicts. |

### TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell, TableCaption

Accept every attribute of their native element.

### Attributes

| Attribute                     | Set on | Effect                   |
| ----------------------------- | ------ | ------------------------ |
| `data-slot="table-container"` | Card   | Set automatically.       |
| `data-size`                   | Card   | Drives the cell padding. |
| `data-selected`               | Row    | Tints a selected row.    |

## Variants

Table has no variants.

## Sizes

From Untitled's table sizes, renamed so the smaller is `default`.

| Size      | Header height | Header padding | Cell padding |
| --------- | ------------- | -------------- | ------------ |
| `default` | 36px          | 20px           | 12px 20px    |
| `md`      | 44px          | 24px           | 16px 24px    |

## Anatomy

| Part   | Value                                                        | Purpose                |
| ------ | ------------------------------------------------------------ | ---------------------- |
| Card   | `rounded-xl bg-card shadow-xs ring-1 ring-border ring-inset` | Frames the table.      |
| Header | `bg-secondary`                                               | Sets the labels apart. |
| Head   | `text-xs font-medium text-muted-foreground`                  | Column labels.         |
| Cell   | `text-sm text-muted-foreground`                              | Data.                  |
| Row    | 1px bottom border, none on the last row                      | Separates rows.        |

## States

| State    | Treatment                                             |
| -------- | ----------------------------------------------------- |
| Hover    | Row tints with foreground at 2.5% over the card.      |
| Selected | Row fills with `bg-secondary`.                        |
| Expanded | A row holding an open menu fills with `bg-secondary`. |

## Required tokens

Table reads these CSS variables. The values are Gantry's theme.

```css
@theme inline {
    --color-card: var(--card);
    --color-secondary: var(--secondary);
    --color-foreground: var(--foreground);
    --color-muted-foreground: var(--muted-foreground);
    --color-border: var(--border);
}

:root {
    --foreground: #171717;
    --card: #fbfbfb;
    --secondary: #1717170d;
    --muted-foreground: #171717b0;
    --border: #1717171f;
}

.dark {
    --foreground: #ececec;
    --card: #1a1a1a;
    --secondary: #ececec12;
    --muted-foreground: #ecececa8;
}
```

## Differences from shadcn

| Topic     | shadcn                     | Gantry                                                  |
| --------- | -------------------------- | ------------------------------------------------------- |
| Container | Plain scroll wrapper       | Card with ring, radius and `shadow-xs`, from Untitled   |
| Header    | Foreground labels, no fill | `text-xs` muted labels on `bg-secondary`, from Untitled |
| Cells     | `p-2`                      | 12px 20px, or 16px 24px at `md`, from Untitled          |
| Sizes     | None                       | `default` and `md`                                      |
| Selection | `data-[state=selected]`    | `data-selected`                                         |

## Rules

- Do put the identifying column first and make it `text-foreground`.
- Do give every checkbox an `aria-label`.
- Do not put more than one primary action in a row.

## Source

`components/ui/table.tsx`

```tsx
import { cn } from "cn";
import type { ComponentProps } from "react";

function Table({
    className,
    size = "default",
    ...props
}: ComponentProps<"table"> & { size?: "default" | "md" }) {
    return (
        <div
            data-slot="table-container"
            data-size={size}
            className="group/table relative w-full overflow-x-auto rounded-xl bg-card shadow-xs ring-1 ring-border ring-inset"
        >
            <table
                data-slot="table"
                className={cn("w-full caption-bottom text-sm", className)}
                {...props}
            />
        </div>
    );
}

function TableHeader({ className, ...props }: ComponentProps<"thead">) {
    return (
        <thead
            data-slot="table-header"
            className={cn("bg-secondary [&_tr]:border-b [&_tr]:hover:bg-transparent", className)}
            {...props}
        />
    );
}

function TableBody({ className, ...props }: ComponentProps<"tbody">) {
    return (
        <tbody
            data-slot="table-body"
            className={cn("[&_tr:last-child]:border-0", className)}
            {...props}
        />
    );
}

function TableFooter({ className, ...props }: ComponentProps<"tfoot">) {
    return (
        <tfoot
            data-slot="table-footer"
            className={cn(
                "border-t bg-secondary font-medium text-foreground/80 [&>tr]:last:border-b-0",
                className,
            )}
            {...props}
        />
    );
}

function TableRow({ className, ...props }: ComponentProps<"tr">) {
    return (
        <tr
            data-slot="table-row"
            className={cn(
                "border-b transition-colors duration-100 ease-linear hover:bg-[color-mix(in_srgb,var(--card),var(--foreground)_2.5%)] has-aria-expanded:bg-secondary data-selected:bg-secondary",
                className,
            )}
            {...props}
        />
    );
}

function TableHead({ className, ...props }: ComponentProps<"th">) {
    return (
        <th
            data-slot="table-head"
            className={cn(
                "h-9 px-5 text-start align-middle text-xs font-medium whitespace-nowrap text-muted-foreground group-data-[size=md]/table:h-11 group-data-[size=md]/table:px-6 [&:has([data-slot=checkbox])]:w-0 [&:has([data-slot=checkbox])]:pe-0",
                className,
            )}
            {...props}
        />
    );
}

function TableCell({ className, ...props }: ComponentProps<"td">) {
    return (
        <td
            data-slot="table-cell"
            className={cn(
                "px-5 py-3 align-middle whitespace-nowrap text-muted-foreground group-data-[size=md]/table:px-6 group-data-[size=md]/table:py-4 [&:has([data-slot=checkbox])]:w-0 [&:has([data-slot=checkbox])]:pe-0",
                className,
            )}
            {...props}
        />
    );
}

function TableCaption({ className, ...props }: ComponentProps<"caption">) {
    return (
        <caption
            data-slot="table-caption"
            className={cn("mt-4 text-sm text-muted-foreground", className)}
            {...props}
        />
    );
}

export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption };
```

## Links

- Interactive page: `/components/table`
- shadcn Table: https://ui.shadcn.com/docs/components/base/table
