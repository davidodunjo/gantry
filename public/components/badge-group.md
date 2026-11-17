---
title: Badge Group
description: Pairs a short label with a message. Untitled UI's Badge Group with a shadcn-style composable API.
base: base
component: true
---

# Badge Group

Pairs a short label with a message. Gantry's Badge Group takes Untitled UI's look and gives it a composable API, built on Base UI's `useRender`, in a monochrome theme.

## Quick reference

```tsx
import { ArrowRight } from "@untitledui/icons";
import { BadgeGroup, BadgeGroupAddon, badgeGroupVariants } from "@/components/ui/badge-group";

<BadgeGroup>
    <BadgeGroupAddon>New</BadgeGroupAddon>
    Read the changelog
    <ArrowRight data-icon="inline-end" />
</BadgeGroup>;
```

- Default variant: `default`. Default size: `default`, which is 28px tall.
- Renders a `<span>`. Use `render={<a />}` to make it a link.
- Child order sets the layout: addon first is leading, addon last is trailing.
- The addon must be a direct child. A Fragment around it hides it from the order check.
- Icons come from `@untitledui/icons`. Do not use `lucide-react`.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/badge-group
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/badge-group.json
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

3. Save the source in the [Source](#source) section as `components/ui/badge-group.tsx`.

4. Update the import paths to match your project.

## Usage

### Leading addon

```tsx
<BadgeGroup>
    <BadgeGroupAddon>New</BadgeGroupAddon>
    Read the changelog
    <ArrowRight data-icon="inline-end" />
</BadgeGroup>
```

### Trailing addon

Put the icon inside the addon.

```tsx
<BadgeGroup>
    Read the changelog
    <BadgeGroupAddon>
        New
        <ArrowRight data-icon="inline-end" />
    </BadgeGroupAddon>
</BadgeGroup>
```

### Variants

```tsx
<BadgeGroup><BadgeGroupAddon>New</BadgeGroupAddon>Default</BadgeGroup>
<BadgeGroup variant="outline"><BadgeGroupAddon>New</BadgeGroupAddon>Outline</BadgeGroup>
<BadgeGroup variant="destructive"><BadgeGroupAddon>Error</BadgeGroupAddon>Destructive</BadgeGroup>
```

### As a link

The hover styles apply only when the group is an `<a>`.

```tsx
<BadgeGroup render={<a href="/changelog" />}>
    <BadgeGroupAddon>New</BadgeGroupAddon>
    Read the changelog
</BadgeGroup>
```

Router links work the same way.

```tsx
import { Link } from "@tanstack/react-router";

<BadgeGroup render={<Link to="/installation" />}>
    <BadgeGroupAddon>New</BadgeGroupAddon>
    Get started
</BadgeGroup>;
```

## API reference

### BadgeGroup

Accepts every native `<span>` attribute.

| Prop        | Type                                      | Default     | Description                                |
| ----------- | ----------------------------------------- | ----------- | ------------------------------------------ |
| `variant`   | `"default" \| "outline" \| "destructive"` | `"default"` | Visual style.                              |
| `size`      | `"default" \| "md"`                       | `"default"` | Text size and addon padding.               |
| `className` | `string`                                  | none        | Merged last, so its classes win conflicts. |
| `render`    | `ReactElement \| function`                | none        | Replaces the rendered element.             |

### BadgeGroupAddon

Accepts every native `<span>` attribute, `className` and `render`. It reads `variant`, `size` and the layout from its `BadgeGroup`.

### badgeGroupVariants

```ts
badgeGroupVariants(options?: {
    variant?: "default" | "outline" | "destructive";
    size?: "default" | "md";
    align?: "leading" | "trailing";
    className?: string;
}): string;
```

Returns the class string for the root. `align` exists only here, because `BadgeGroup` works it out from child order.

### Attributes

| Attribute                       | Set on     | Effect                                     |
| ------------------------------- | ---------- | ------------------------------------------ |
| `data-slot="badge-group"`       | Root       | Set automatically.                         |
| `data-slot="badge-group-addon"` | Addon      | Set automatically.                         |
| `data-variant`                  | Root       | Set automatically from `variant`.          |
| `data-size`                     | Root       | Set automatically from `size`.             |
| `data-align`                    | Root       | `leading` or `trailing`, from child order. |
| `data-icon="inline-end"`        | Child icon | Adds the space before a trailing icon.     |

## Variants

| Variant       | Use for                    | Surface                | Text                 | Ring                  | Radius |
| ------------- | -------------------------- | ---------------------- | -------------------- | --------------------- | ------ |
| `default`     | Announcements.             | `bg-secondary`         | `text-foreground/80` | `ring-border`         | Full   |
| `outline`     | Quiet notices, with a dot. | `bg-card`, `shadow-xs` | `text-foreground/80` | `ring-input`          | 10px   |
| `destructive` | Errors and failed states.  | `bg-destructive/10`    | `text-destructive`   | `ring-destructive/20` | Full   |

The addon sits on `bg-card` in every variant. In dark mode, `destructive` uses `bg-destructive/20`.

## Sizes

| Size      | Height | Font size | Leading addon padding  | Trailing addon padding                        | Root icon | Addon icon |
| --------- | ------ | --------- | ---------------------- | --------------------------------------------- | --------- | ---------- |
| `default` | 28px   | 12px      | 8px, 6px on `outline`  | 8px start, 6px end                            | 16px      | 12px       |
| `md`      | 32px   | 14px      | 10px, 8px on `outline` | 10px start, 8px end, 8px and 6px on `outline` | 16px      | 12px       |

## Anatomy

| Part  | Value                                             | Purpose                                                                |
| ----- | ------------------------------------------------- | ---------------------------------------------------------------------- |
| Root  | 1px inset ring, 4px vertical padding              | Holds the addon and message.                                           |
| Addon | `bg-card`, 1px inset ring, 2px vertical padding   | The short label.                                                       |
| Dot   | 8px, `bg-foreground/55`, 3px `outline-secondary`  | `outline` only. In the addon when leading, at the start when trailing. |
| Icon  | 16px at root, 12px with a 3px stroke in the addon | Points onward.                                                         |

## States

| State | Treatment                                                                                 |
| ----- | ----------------------------------------------------------------------------------------- |
| Hover | Surface changes on `<a>` groups, 100ms linear.                                            |
| Focus | 2px outline, 2px offset, `outline-ring`. Only reachable when `render` makes it focusable. |

Badge Group has no disabled state.

## Required tokens

Badge Group reads these CSS variables. The values are Gantry's theme.

```css
@theme inline {
    --color-secondary: var(--secondary);
    --color-foreground: var(--foreground);
    --color-muted-foreground: var(--muted-foreground);
    --color-card: var(--card);
    --color-border: var(--border);
    --color-input: var(--input);
    --color-ring: var(--ring);
    --color-destructive: var(--destructive);
    --radius-md: calc(var(--radius) * 0.8);
}

:root {
    --radius: 0.5rem;
    --foreground: #171717;
    --card: #fbfbfb;
    --wash: #1717170d;
    --border: #1717171f;
    --muted-foreground: #171717b0;
    --destructive: oklch(0.577 0.245 27.325);
    --secondary: var(--wash);
    --input: color-mix(in srgb, var(--foreground) 18%, transparent);
    --ring: var(--muted-foreground);
}

.dark {
    --foreground: #ececec;
    --card: #1a1a1a;
    --wash: #ececec12;
    --border: #ececec24;
    --muted-foreground: #ecececa8;
    --destructive: oklch(0.704 0.191 22.216);
}
```

## Differences from shadcn

shadcn has no equivalent. This is how Untitled UI's `BadgeGroup` props map to Gantry.

| Untitled                                  | Gantry                                       |
| ----------------------------------------- | -------------------------------------------- |
| `addonText="New"`                         | `<BadgeGroupAddon>New</BadgeGroupAddon>`     |
| `align="leading"`                         | Addon is not the last child                  |
| `align="trailing"`                        | Addon is the last child                      |
| `theme="light" color="gray"`              | `variant="default"`                          |
| `theme="modern"`                          | `variant="outline"`                          |
| `theme="light" color="error"`             | `variant="destructive"`                      |
| `color="brand"`, `"warning"`, `"success"` | Dropped. The theme is monochrome.            |
| `size="md"`                               | `size="default"`                             |
| `size="lg"`                               | `size="md"`                                  |
| `iconTrailing={Icon}`                     | `<Icon data-icon="inline-end" />` as a child |
| `<div>` with `cursor-pointer`             | `render={<a />}`                             |

## Rules

- Do use `render` for links, so the group has real link semantics.
- Do put the addon as a direct child, first or last.
- Do put a trailing icon inside a trailing addon.
- Do include message text. An addon alone keeps the gap beside it.
- Do not pass `align`. Child order sets it.
- Do not pass `size="sm"` or `size="lg"`. They do not exist.
- Do not import icons from `lucide-react`.

## Source

`components/ui/badge-group.tsx`

```tsx
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Children, createContext, isValidElement, useContext } from "react";

const dotClassName =
    "size-2 shrink-0 rounded-full bg-foreground/55 outline-3 -outline-offset-1 outline-secondary";

const badgeGroupVariants = cva(
    "group/badge-group inline-flex w-fit items-center py-1 font-medium whitespace-nowrap ring-1 transition-[background-color] duration-100 ease-linear ring-inset focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&>[data-icon=inline-end]]:ms-1 [&>svg]:pointer-events-none [&>svg]:size-4 [&>svg]:shrink-0",
    {
        variants: {
            variant: {
                default:
                    "rounded-full bg-secondary text-foreground/80 ring-border [a]:hover:bg-[color-mix(in_srgb,var(--secondary),var(--foreground)_6%)] [&>svg]:text-muted-foreground",
                outline:
                    "rounded-[10px] bg-card text-foreground/80 shadow-xs ring-input [a]:hover:bg-[color-mix(in_srgb,var(--card),var(--foreground)_4%)] [&>svg]:text-muted-foreground",
                destructive:
                    "rounded-full bg-destructive/10 text-destructive ring-destructive/20 dark:bg-destructive/20 [a]:hover:bg-destructive/20",
            },
            size: {
                default: "text-xs",
                md: "text-sm",
            },
            align: {
                leading: "ps-1 pe-2",
                trailing: "pe-1",
            },
        },
        compoundVariants: [
            { align: "trailing", variant: ["default", "destructive"], className: "ps-3" },
            { align: "trailing", variant: "outline", size: "default", className: "ps-2.5" },
            { align: "trailing", variant: "outline", size: "md", className: "ps-3" },
        ],
        defaultVariants: {
            variant: "default",
            size: "default",
            align: "leading",
        },
    },
);

const badgeGroupAddonVariants = cva(
    "inline-flex items-center py-0.5 ring-1 ring-inset [&>svg]:size-3 [&>svg]:shrink-0 [&>svg]:stroke-[3px]",
    {
        variants: {
            variant: {
                default: "rounded-full bg-card text-current ring-border",
                outline: "rounded-md bg-card shadow-xs ring-input [&>svg]:text-muted-foreground",
                destructive: "rounded-full bg-card text-current ring-destructive/20",
            },
            size: {
                default: "[&>[data-icon=inline-end]]:ms-0.5",
                md: "[&>[data-icon=inline-end]]:ms-1",
            },
            align: {
                leading: "me-2",
                trailing: "ms-2",
            },
        },
        compoundVariants: [
            {
                align: "leading",
                variant: ["default", "destructive"],
                size: "default",
                className: "px-2",
            },
            {
                align: "leading",
                variant: ["default", "destructive"],
                size: "md",
                className: "px-2.5",
            },
            { align: "leading", variant: "outline", size: "default", className: "gap-1 px-1.5" },
            { align: "leading", variant: "outline", size: "md", className: "gap-1.5 px-2" },
            { align: "trailing", size: "default", className: "ps-2 pe-1.5" },
            {
                align: "trailing",
                variant: ["default", "destructive"],
                size: "md",
                className: "ps-2.5 pe-2",
            },
            { align: "trailing", variant: "outline", size: "md", className: "ps-2 pe-1.5" },
        ],
        defaultVariants: {
            variant: "default",
            size: "default",
            align: "leading",
        },
    },
);

const BadgeGroupContext = createContext<VariantProps<typeof badgeGroupVariants>>({});

function BadgeGroup({
    className,
    variant = "default",
    size = "default",
    render,
    children,
    ...props
}: useRender.ComponentProps<"span"> & Omit<VariantProps<typeof badgeGroupVariants>, "align">) {
    const childNodes = Children.toArray(children);
    const lastChild = childNodes.at(-1);
    const isAddonLast =
        childNodes.length > 1 && isValidElement(lastChild) && lastChild.type === BadgeGroupAddon;
    const align = isAddonLast ? "trailing" : "leading";
    const badgeGroup = useRender({
        defaultTagName: "span",
        props: mergeProps<"span">(
            {
                className: cn(badgeGroupVariants({ variant, size, align }), className),
                children: (
                    <>
                        {variant === "outline" && isAddonLast && (
                            <span className={cn(dotClassName, size === "md" ? "me-2" : "me-1.5")} />
                        )}
                        {children}
                    </>
                ),
            },
            props,
        ),
        render,
        state: { slot: "badge-group", variant, size, align },
    });

    return <BadgeGroupContext value={{ variant, size, align }}>{badgeGroup}</BadgeGroupContext>;
}

function BadgeGroupAddon({
    className,
    render,
    children,
    ...props
}: useRender.ComponentProps<"span">) {
    const { variant, size, align } = useContext(BadgeGroupContext);

    return useRender({
        defaultTagName: "span",
        props: mergeProps<"span">(
            {
                className: cn(badgeGroupAddonVariants({ variant, size, align }), className),
                children: (
                    <>
                        {variant === "outline" && align === "leading" && (
                            <span className={dotClassName} />
                        )}
                        {children}
                    </>
                ),
            },
            props,
        ),
        render,
        state: { slot: "badge-group-addon" },
    });
}

export { BadgeGroup, BadgeGroupAddon, badgeGroupVariants };
```

## Links

- Interactive page: `/components/badge-group`
- Base UI useRender: https://base-ui.com/react/utils/use-render
- Badge: `/components/badge`
