---
title: Badge
description: Labels a status or category. A shadcn-compatible Badge with the Untitled UI look.
base: base
component: true
---

# Badge

Labels a status or category. Gantry's Badge keeps shadcn's `Badge` and `badgeVariants` exports, built on Base UI's `useRender`, and adds sizes and the Untitled UI pill style in a monochrome theme.

## Quick reference

```tsx
import { Badge, badgeVariants } from "@/components/ui/badge";

<Badge>Active</Badge>;
```

- Default variant: `default`. Default size: `default`, which is 22px tall.
- Renders a `<span>`. It is not interactive unless `render` makes it a link or button.
- Icons come from `@untitledui/icons`. Do not use `lucide-react`.
- Add `data-icon="inline-start"` or `data-icon="inline-end"` to an icon beside text.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/badge
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/badge.json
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

3. Save the source in the [Source](#source) section as `components/ui/badge.tsx`.

4. Update the import paths to match your project.

## Usage

### Variants

```tsx
<Badge>Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="outline">Outline</Badge>
<Badge variant="destructive">Destructive</Badge>
<Badge variant="ghost">Ghost</Badge>
<Badge variant="link">Link</Badge>
```

### Sizes

```tsx
<Badge>Default</Badge>
<Badge size="md">Medium</Badge>
<Badge size="lg">Large</Badge>
```

### With icons

The `data-icon` attribute reduces the padding on the icon's side.

```tsx
import { ArrowRight, Check } from "@untitledui/icons";

<Badge variant="secondary">
    <Check data-icon="inline-start" />
    Verified
</Badge>

<Badge variant="outline">
    Open
    <ArrowRight data-icon="inline-end" />
</Badge>
```

### Shapes

`square` is Untitled's badge shape: 6px corners, 8px at `lg`, with tighter side padding.

```tsx
<Badge>Pill</Badge>
<Badge shape="square">Square</Badge>
```

### As a link

The hover styles on `default`, `secondary`, `outline` and `destructive` apply only when the badge is an `<a>`.

```tsx
<Badge render={<a href="/changelog" />} variant="outline">
    Changelog
</Badge>
```

Router links work the same way.

```tsx
import { Link } from "@tanstack/react-router";

<Badge render={<Link to="/installation" />}>Get started</Badge>;
```

## API reference

### Badge

Accepts every native `<span>` attribute.

| Prop        | Type                                                                          | Default     | Description                                |
| ----------- | ----------------------------------------------------------------------------- | ----------- | ------------------------------------------ |
| `variant`   | `"default" \| "secondary" \| "outline" \| "destructive" \| "ghost" \| "link"` | `"default"` | Visual style.                              |
| `size`      | `"default" \| "md" \| "lg"`                                                   | `"default"` | Height, padding and text size.             |
| `shape`     | `"pill" \| "square"`                                                          | `"pill"`    | Corner radius and side padding.            |
| `className` | `string`                                                                      | none        | Merged last, so its classes win conflicts. |
| `render`    | `ReactElement \| function`                                                    | none        | Replaces the rendered element.             |

### badgeVariants

```ts
badgeVariants(options?: {
    variant?: "default" | "secondary" | "outline" | "destructive" | "ghost" | "link";
    size?: "default" | "md" | "lg";
    shape?: "pill" | "square";
    className?: string;
}): string;
```

Returns the class string. Use it to give another element the look of a badge.

### Attributes

| Attribute                  | Set on     | Effect                                                     |
| -------------------------- | ---------- | ---------------------------------------------------------- |
| `data-slot="badge"`        | Badge root | Set automatically. Use it to target badges from parents.   |
| `data-variant`             | Badge root | Set automatically from `variant`.                          |
| `data-size`                | Badge root | Set automatically from `size`.                             |
| `data-icon="inline-start"` | Child icon | Reduces start padding when an icon comes before the label. |
| `data-icon="inline-end"`   | Child icon | Reduces end padding when an icon comes after the label.    |
| `aria-invalid`             | Badge root | Changes the ring to `ring-destructive/40`.                 |

## Variants

| Variant       | Use for                                      | Surface                    | Text                      | Ring                  |
| ------------- | -------------------------------------------- | -------------------------- | ------------------------- | --------------------- |
| `default`     | The strongest status in a group.             | `bg-primary`               | `text-primary-foreground` | None                  |
| `secondary`   | Neutral counts and categories.               | `bg-secondary`             | `text-foreground/80`      | `ring-border`         |
| `outline`     | Labels on busy surfaces.                     | `bg-card`, `shadow-xs`     | `text-foreground/80`      | `ring-input`          |
| `destructive` | Errors and failed states.                    | `bg-destructive/10`        | `text-destructive`        | `ring-destructive/20` |
| `ghost`       | Quiet labels. Shows a surface only on hover. | None, `bg-accent` on hover | `text-foreground/70`      | None                  |
| `link`        | Inline references.                           | None                       | `text-foreground/70`      | None                  |

In dark mode, `destructive` uses `bg-destructive/20`.

## Sizes

| Size      | Height | Font size | Gap | Side padding | Padding beside icon | Icon |
| --------- | ------ | --------- | --- | ------------ | ------------------- | ---- |
| `default` | 22px   | 12px      | 4px | 8px          | 6px                 | 12px |
| `md`      | 24px   | 14px      | 6px | 10px         | 8px                 | 12px |
| `lg`      | 28px   | 14px      | 6px | 12px         | 10px                | 12px |

With `shape="square"`, side padding is 6px, 8px and 10px, the same as the padding beside an icon.

## States

| State   | Treatment                                                                                        |
| ------- | ------------------------------------------------------------------------------------------------ |
| Hover   | Surface changes on `<a>` badges, and always on `ghost`. `link` shows an underline. 100ms linear. |
| Focus   | 2px outline, 2px offset, `outline-ring`. Only reachable when `render` makes it focusable.        |
| Invalid | Ring changes to `ring-destructive/40`.                                                           |

Badge has no disabled state.

## Required tokens

Badge reads these CSS variables. The values are Gantry's theme.

```css
@theme inline {
    --color-primary: var(--primary);
    --color-primary-foreground: var(--primary-foreground);
    --color-secondary: var(--secondary);
    --color-foreground: var(--foreground);
    --color-card: var(--card);
    --color-accent: var(--accent);
    --color-border: var(--border);
    --color-input: var(--input);
    --color-ring: var(--ring);
    --color-destructive: var(--destructive);
}

:root {
    --background: #f5f5f5;
    --foreground: #171717;
    --card: #fbfbfb;
    --wash: #1717170d;
    --border: #1717171f;
    --muted-foreground: #171717b0;
    --destructive: oklch(0.577 0.245 27.325);
    --primary: var(--foreground);
    --primary-foreground: var(--background);
    --secondary: var(--wash);
    --accent: var(--wash);
    --input: color-mix(in srgb, var(--foreground) 18%, transparent);
    --ring: var(--muted-foreground);
}

.dark {
    --background: #111111;
    --foreground: #ececec;
    --card: #1a1a1a;
    --wash: #ececec12;
    --border: #ececec24;
    --muted-foreground: #ecececa8;
    --destructive: oklch(0.704 0.191 22.216);
}
```

## Differences from shadcn

| Topic | shadcn            | Gantry                                  |
| ----- | ----------------- | --------------------------------------- |
| Sizes | No `size` prop    | `default`, `md`, `lg`. Default is 22px. |
| Icons | `lucide-react`    | `@untitledui/icons`, 12px               |
| Shape | Pill only         | `pill` or `square`, from Untitled       |
| Focus | 3px ring          | 2px outline with a 2px offset           |
| Rings | Borders per style | 1px inset ring on every variant         |

## Rules

- Do use `Badge` for status, counts and categories.
- Do use `render` for links, so the badge keeps its element semantics.
- Do not use a `Badge` as a button. Use `Button` with `size="xs"`.
- Do not pass `size="sm"`. It does not exist.
- Do not import icons from `lucide-react`.
- Do not put a `size-*` class on an icon. Badge sets every direct child icon to 12px.

## Source

`components/ui/badge.tsx`

```tsx
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const badgeVariants = cva(
    "group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden font-medium whitespace-nowrap ring-1 transition-[background-color,color,text-decoration-color] duration-100 ease-linear ring-inset focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3 [&>svg]:shrink-0 [&>svg]:stroke-[2.25px]",
    {
        variants: {
            variant: {
                default:
                    "bg-primary text-primary-foreground ring-transparent [a]:hover:bg-primary/90",
                secondary:
                    "bg-secondary text-foreground/80 ring-border [a]:hover:bg-[color-mix(in_srgb,var(--secondary),var(--foreground)_6%)]",
                outline:
                    "bg-card text-foreground/80 shadow-xs ring-input [a]:hover:bg-[color-mix(in_srgb,var(--card),var(--foreground)_4%)]",
                destructive:
                    "bg-destructive/10 text-destructive ring-destructive/20 dark:bg-destructive/20 [a]:hover:bg-destructive/20",
                ghost: "text-foreground/70 ring-transparent hover:bg-accent",
                link: "text-foreground/70 underline decoration-transparent underline-offset-4 ring-transparent hover:decoration-foreground/40",
            },
            size: {
                default:
                    "h-[22px] gap-1 px-2 text-xs has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5",
                md: "h-6 gap-1.5 px-2.5 text-sm has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2",
                lg: "h-7 gap-1.5 px-3 text-sm has-data-[icon=inline-end]:pe-2.5 has-data-[icon=inline-start]:ps-2.5",
            },
            shape: {
                pill: "rounded-full",
                square: "rounded-md",
            },
        },
        compoundVariants: [
            { shape: "square", size: "default", className: "px-1.5" },
            { shape: "square", size: "md", className: "px-2" },
            { shape: "square", size: "lg", className: "rounded-lg px-2.5" },
        ],
        defaultVariants: {
            variant: "default",
            size: "default",
            shape: "pill",
        },
    },
);

function Badge({
    className,
    variant = "default",
    size = "default",
    shape = "pill",
    render,
    ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
    return useRender({
        defaultTagName: "span",
        props: mergeProps<"span">(
            { className: cn(badgeVariants({ variant, size, shape }), className) },
            props,
        ),
        render,
        state: { slot: "badge", variant, size, shape },
    });
}

export { Badge, badgeVariants };
```

## Links

- Interactive page: `/components/badge`
- Base UI useRender: https://base-ui.com/react/utils/use-render
- shadcn Badge: https://ui.shadcn.com/docs/components/base/badge
