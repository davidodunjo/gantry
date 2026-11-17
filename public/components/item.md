---
title: Item
description: Lays out a row of media, text and actions. A shadcn-compatible Item with the Untitled UI look.
base: base
component: true
---

# Item

Lays out a row of media, text and actions. Gantry's Item keeps shadcn's ten parts and takes Untitled UI's list rows on Card's surface: an inset ring, a soft shadow and a ringed icon tile.

## Quick reference

```tsx
import { Button } from "@/components/ui/button";
import {
    Item,
    ItemActions,
    ItemContent,
    ItemDescription,
    ItemMedia,
    ItemTitle,
} from "@/components/ui/item";

<Item variant="outline">
    <ItemMedia variant="image">
        <img src="/avatar.svg" alt="" />
    </ItemMedia>
    <ItemContent>
        <ItemTitle>Olivia Rhye</ItemTitle>
        <ItemDescription>olivia@untitledui.com</ItemDescription>
    </ItemContent>
    <ItemActions>
        <Button variant="outline" size="xs">
            View
        </Button>
    </ItemActions>
</Item>;
```

- Default variant: `default`, with no surface. `outline` is the card row, `muted` a filled one.
- Default size: `default`, the most compact. `md` and `lg` grow from there.
- Renders a `<div>`. Use `render` to make the whole row a link or button.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/item
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/item.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add @base-ui/react class-variance-authority cn
```

2. Add Gantry's Separator, which `ItemSeparator` renders.

3. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

4. Save the source in the [Source](#source) section as `components/ui/item.tsx`.

5. Update the import paths to match your project.

## Usage

### Icon media

```tsx
<Item variant="outline" size="md">
    <ItemMedia variant="icon">
        <ShieldTick />
    </ItemMedia>
    <ItemContent>
        <ItemTitle>Two-step login</ItemTitle>
        <ItemDescription>Asks for a code at sign in.</ItemDescription>
    </ItemContent>
</Item>
```

### As a link

The row takes a hover fill when it renders an `<a>` or `<button>`.

```tsx
<Item variant="outline" render={<a href="/settings/billing" />}>
    <ItemContent>
        <ItemTitle>Billing</ItemTitle>
        <ItemDescription>Plans, invoices and payment methods.</ItemDescription>
    </ItemContent>
    <ItemActions>
        <ChevronRight className="size-4 text-foreground/40" />
    </ItemActions>
</Item>
```

### A list

`ItemGroup` stacks items with `role="list"` and spaces them by their size. Give each item `role="listitem"`.

```tsx
<ItemGroup>
    {people.map((person) => (
        <Item key={person.email} role="listitem" variant="outline">
            <ItemContent>
                <ItemTitle>{person.name}</ItemTitle>
                <ItemDescription>{person.email}</ItemDescription>
            </ItemContent>
        </Item>
    ))}
</ItemGroup>
```

### Header and footer

`ItemHeader` and `ItemFooter` take a full row above or below the content, such as a cover image or a meta line.

```tsx
<Item variant="outline">
    <ItemHeader>
        <img src="/cover.jpg" alt="" className="aspect-video w-full rounded-lg object-cover" />
    </ItemHeader>
    <ItemContent>
        <ItemTitle>Quarterly report</ItemTitle>
    </ItemContent>
    <ItemFooter>Updated 2 days ago</ItemFooter>
</Item>
```

## API reference

### Item

Accepts every native `<div>` attribute.

| Prop        | Type                                | Default     | Description                                |
| ----------- | ----------------------------------- | ----------- | ------------------------------------------ |
| `variant`   | `"default" \| "outline" \| "muted"` | `"default"` | Surface.                                   |
| `size`      | `"default" \| "md" \| "lg"`         | `"default"` | Padding, gap, corners and media size.      |
| `render`    | `ReactElement \| function`          | none        | Replaces the `<div>`, such as with `<a>`.  |
| `className` | `string`                            | none        | Merged last, so its classes win conflicts. |

### ItemMedia

Accepts every native `<div>` attribute.

| Prop      | Type                             | Default     | Description                                        |
| --------- | -------------------------------- | ----------- | -------------------------------------------------- |
| `variant` | `"default" \| "icon" \| "image"` | `"default"` | `icon` is a ringed tile, `image` crops an `<img>`. |

### ItemDescription

Accepts every native `<p>` attribute. Clamps to two lines.

### ItemContent, ItemTitle, ItemActions, ItemHeader, ItemFooter, ItemGroup

Each accepts every native `<div>` attribute. `ItemTitle` clamps to one line.

### ItemSeparator

Accepts every Separator prop. Always horizontal.

### Attributes

| Attribute                      | Set on      | Effect                                       |
| ------------------------------ | ----------- | -------------------------------------------- |
| `data-slot="item"`             | Root        | Set automatically.                           |
| `data-variant`, `data-size`    | Root        | Set automatically from `variant` and `size`. |
| `data-slot="item-media"`       | Media       | Set automatically, with `data-variant`.      |
| `data-slot="item-content"`     | Content     | Set automatically.                           |
| `data-slot="item-title"`       | Title       | Set automatically.                           |
| `data-slot="item-description"` | Description | Set automatically. Tops the media.           |
| `data-slot="item-actions"`     | Actions     | Set automatically.                           |
| `data-slot="item-header"`      | Header      | Set automatically.                           |
| `data-slot="item-footer"`      | Footer      | Set automatically.                           |
| `data-slot="item-group"`       | Group       | Set automatically, with `role="list"`.       |
| `data-slot="item-separator"`   | Separator   | Set automatically.                           |

## Variants

| Variant   | Use for                            | Surface                               |
| --------- | ---------------------------------- | ------------------------------------- |
| `default` | Rows inside a card or menu.        | None. `bg-accent` on link hover.      |
| `outline` | Standalone rows and stacked lists. | `bg-card`, `ring-border`, `shadow-xs` |
| `muted`   | Quiet rows on a card.              | `bg-secondary`                        |

| Media variant | Look                                                          |
| ------------- | ------------------------------------------------------------- |
| `default`     | As given, such as an Avatar.                                  |
| `icon`        | 32, 36 or 40px tile, `bg-card`, `ring-input`, 16 or 20px icon |
| `image`       | 32, 40 or 48px, cropped, 6px or 8px corners                   |

## Sizes

| Size      | Padding      | Gap  | Corners | Description | Image | Icon tile |
| --------- | ------------ | ---- | ------- | ----------- | ----- | --------- |
| `default` | 12px by 8px  | 10px | 8px     | 12px        | 32px  | 32px      |
| `md`      | 14px by 12px | 12px | 12px    | 14px        | 40px  | 36px      |
| `lg`      | 16px         | 16px | 12px    | 14px        | 48px  | 40px      |

Titles are 14px `font-medium` at every size. `ItemGroup` spaces items 8px, 12px or 16px apart to match their size. Keep one size per group.

## Anatomy

```text
ItemGroup (optional)
├── Item
│   ├── ItemHeader (optional)
│   ├── ItemMedia (optional)
│   ├── ItemContent
│   │   ├── ItemTitle
│   │   └── ItemDescription (optional)
│   ├── ItemActions (optional)
│   └── ItemFooter (optional)
└── ItemSeparator (optional)
```

## States

| State | Look                                                                       |
| ----- | -------------------------------------------------------------------------- |
| Hover | Rows rendered as `<a>` or `<button>` darken 4–6% over 100ms.               |
| Focus | 2px `outline-ring`, offset 2px.                                            |
| Wrap  | Actions drop below the content when the row is too narrow, as shadcn's do. |

## Required tokens

```css
@theme inline {
    --color-foreground: var(--foreground);
    --color-muted-foreground: var(--muted-foreground);
    --color-card: var(--card);
    --color-border: var(--border);
    --color-secondary: var(--secondary);
    --color-accent: var(--accent);
    --color-ring: var(--ring);
}

:root {
    --foreground: #171717;
    --muted-foreground: #171717b0;
    --card: #fbfbfb;
    --border: #1717171f;
    --secondary: #1717170d;
    --accent: #1717170d;
    --ring: var(--muted-foreground);
}

.dark {
    --foreground: #ececec;
    --muted-foreground: #ecececa8;
    --card: #1a1a1a;
    --border: #ececec24;
    --secondary: #ececec12;
    --accent: #ececec12;
}
```

## Differences from shadcn

| Topic        | shadcn                                   | Gantry                                               |
| ------------ | ---------------------------------------- | ---------------------------------------------------- |
| Sizes        | `xs`, `sm` and `default`, smallest first | `default`, `md` and `lg`, smallest first             |
| Default size | The largest                              | The smallest, as every Gantry component              |
| Edges        | Borders                                  | Inset rings; `outline` adds `shadow-xs` on `bg-card` |
| Icon media   | A bare 16px icon                         | A ringed tile, as Untitled's featured icons          |
| Focus        | 3px translucent ring                     | 2px `outline-ring`, offset 2px                       |

## Rules

- Do give `ItemMedia variant="image"` an `<img>` with `alt`, or `alt=""` when the title names it.
- Do give items `role="listitem"` inside `ItemGroup`.
- Do use `render` for a row that navigates, not a click handler on a `<div>`.
- Do not put more than two actions in a row.
- Do not import icons from `lucide-react`.

## Source

`components/ui/item.tsx`

```tsx
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps } from "react";
import { Separator } from "@/components/ui/separator";

function ItemGroup({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            role="list"
            data-slot="item-group"
            className={cn(
                "group/item-group flex w-full flex-col gap-2 has-data-[size=lg]:gap-4 has-data-[size=md]:gap-3",
                className,
            )}
            {...props}
        />
    );
}

function ItemSeparator({ className, ...props }: ComponentProps<typeof Separator>) {
    return (
        <Separator
            data-slot="item-separator"
            orientation="horizontal"
            className={cn("my-1", className)}
            {...props}
        />
    );
}

const itemVariants = cva(
    "group/item flex w-full flex-wrap items-center text-sm ring-1 transition-[background-color,box-shadow] duration-100 ease-linear ring-inset focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    {
        variants: {
            variant: {
                default: "ring-transparent [a]:hover:bg-accent [button]:hover:bg-accent",
                outline:
                    "bg-card shadow-xs ring-border [a]:hover:bg-[color-mix(in_srgb,var(--card),var(--foreground)_4%)] [button]:hover:bg-[color-mix(in_srgb,var(--card),var(--foreground)_4%)]",
                muted: "bg-secondary ring-transparent [a]:hover:bg-[color-mix(in_srgb,var(--secondary),var(--foreground)_6%)] [button]:hover:bg-[color-mix(in_srgb,var(--secondary),var(--foreground)_6%)]",
            },
            size: {
                default: "gap-2.5 rounded-lg px-3 py-2",
                md: "gap-3 rounded-xl px-3.5 py-3",
                lg: "gap-4 rounded-xl px-4 py-4",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    },
);

function Item({
    className,
    variant = "default",
    size = "default",
    render,
    ...props
}: useRender.ComponentProps<"div"> & VariantProps<typeof itemVariants>) {
    return useRender({
        defaultTagName: "div",
        props: mergeProps<"div">(
            { className: cn(itemVariants({ variant, size }), className) },
            props,
        ),
        render,
        state: { slot: "item", variant, size },
    });
}

const itemMediaVariants = cva(
    "flex shrink-0 items-center justify-center gap-2 group-has-data-[slot=item-description]/item:self-start [&_svg]:pointer-events-none",
    {
        variants: {
            variant: {
                default: "bg-transparent",
                icon: "size-8 rounded-lg bg-card text-foreground/80 shadow-skeuomorphic ring-1 ring-input ring-inset group-data-[size=lg]/item:size-10 group-data-[size=md]/item:size-9 [&_svg:not([class*='size-'])]:size-4 group-data-[size=lg]/item:[&_svg:not([class*='size-'])]:size-5",
                image: "size-8 overflow-hidden rounded-md group-data-[size=lg]/item:size-12 group-data-[size=lg]/item:rounded-lg group-data-[size=md]/item:size-10 [&_img]:size-full [&_img]:object-cover",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    },
);

function ItemMedia({
    className,
    variant = "default",
    ...props
}: ComponentProps<"div"> & VariantProps<typeof itemMediaVariants>) {
    return (
        <div
            data-slot="item-media"
            data-variant={variant}
            className={cn(itemMediaVariants({ variant }), className)}
            {...props}
        />
    );
}

function ItemContent({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="item-content"
            className={cn(
                "flex min-w-0 flex-1 flex-col gap-0.5 group-data-[size=lg]/item:gap-1 [&+[data-slot=item-content]]:flex-none",
                className,
            )}
            {...props}
        />
    );
}

function ItemTitle({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="item-title"
            className={cn(
                "line-clamp-1 flex w-fit items-center gap-2 text-sm leading-5 font-medium text-foreground underline-offset-4",
                className,
            )}
            {...props}
        />
    );
}

function ItemDescription({ className, ...props }: ComponentProps<"p">) {
    return (
        <p
            data-slot="item-description"
            className={cn(
                "line-clamp-2 text-start text-sm leading-5 font-normal text-muted-foreground group-data-[size=default]/item:text-xs group-data-[size=default]/item:leading-4.5 [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-foreground",
                className,
            )}
            {...props}
        />
    );
}

function ItemActions({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="item-actions"
            className={cn("flex items-center gap-2", className)}
            {...props}
        />
    );
}

function ItemHeader({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="item-header"
            className={cn("flex basis-full items-center justify-between gap-2", className)}
            {...props}
        />
    );
}

function ItemFooter({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="item-footer"
            className={cn("flex basis-full items-center justify-between gap-2", className)}
            {...props}
        />
    );
}

export {
    Item,
    ItemMedia,
    ItemContent,
    ItemActions,
    ItemGroup,
    ItemSeparator,
    ItemTitle,
    ItemDescription,
    ItemHeader,
    ItemFooter,
};
```

## Links

- Interactive page: `/components/item`
- shadcn Item: https://ui.shadcn.com/docs/components/base/item
