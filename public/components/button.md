---
title: Button
description: Starts an action or submits a form. A shadcn-compatible Button with the Untitled UI look.
base: base
component: true
---

# Button

Starts an action or submits a form. Gantry's Button keeps shadcn's `Button` and `buttonVariants` exports, built on Base UI, and applies the Untitled UI visual style in a monochrome theme.

## Quick reference

```tsx
import { Button, buttonVariants } from "@/components/ui/button";

<Button>Continue</Button>;
```

- Default variant: `default`. Default size: `default`, which is 36px tall.
- Icons come from `@untitledui/icons`. Do not use `lucide-react`.
- Add `data-icon="inline-start"` or `data-icon="inline-end"` to an icon beside text.
- Icon-only buttons use an `icon*` size and need an `aria-label`.
- Links use `buttonVariants` on the link element, not `<Button render={<a />} />`.
- A `Button` is `type="button"` by default. Set `type="submit"` inside forms.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/button
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/button.json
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

3. Save the source in the [Source](#source) section as `components/ui/button.tsx`.

4. Update the import paths to match your project.

## Usage

### Variants

```tsx
<Button>Default</Button>
<Button variant="outline">Outline</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="link">Link</Button>
```

### Sizes

```tsx
<Button size="xs">Extra small</Button>
<Button>Default</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
<Button size="xl">Extra large</Button>
```

### With icons

The `data-icon` attribute reduces the padding on the icon's side.

```tsx
import { ArrowRight, Plus } from "@untitledui/icons";

<Button>
    <Plus data-icon="inline-start" />
    New project
</Button>

<Button variant="outline">
    Continue
    <ArrowRight data-icon="inline-end" />
</Button>
```

### Icon only

```tsx
import { Plus } from "@untitledui/icons";

<Button variant="outline" size="icon" aria-label="Add project">
    <Plus />
</Button>;
```

### Loading

Button has no loading prop. Disable it and render a spinning icon.

```tsx
import { Loading01 } from "@untitledui/icons";

<Button disabled>
    <Loading01 data-icon="inline-start" className="animate-spin" />
    Saving
</Button>;
```

An icon with its own `size-*` class keeps that size instead of the button's icon size.

### Form submit

```tsx
<Button type="submit">Save changes</Button>
```

### As a link

Base UI's Button applies `role="button"`, which overrides the link role on `<a>`. Style the link with `buttonVariants` instead.

```tsx
import { buttonVariants } from "@/components/ui/button";

<a href="/pricing" className={buttonVariants({ variant: "outline" })}>
    Pricing
</a>;
```

The same applies to router links.

```tsx
import { Link } from "@tanstack/react-router";

<Link to="/installation" className={buttonVariants({ size: "md" })}>
    Get started
</Link>;
```

### Disabled but focusable

Use this when a disabled button still needs to be reachable, for example to show a tooltip.

```tsx
<Button disabled focusableWhenDisabled>
    Publish
</Button>
```

## API reference

### Button

Accepts every prop of Base UI's `Button` and every native `<button>` attribute.

| Prop                    | Type                                                                                                      | Default     | Description                                                                  |
| ----------------------- | --------------------------------------------------------------------------------------------------------- | ----------- | ---------------------------------------------------------------------------- |
| `variant`               | `"default" \| "outline" \| "secondary" \| "ghost" \| "destructive" \| "link"`                             | `"default"` | Visual style.                                                                |
| `size`                  | `"xs" \| "default" \| "md" \| "lg" \| "xl" \| "icon-xs" \| "icon" \| "icon-md" \| "icon-lg" \| "icon-xl"` | `"default"` | Height, padding and text size.                                               |
| `className`             | `string`                                                                                                  | none        | Merged last, so its classes win conflicts.                                   |
| `disabled`              | `boolean`                                                                                                 | `false`     | Dims the button and ignores interaction.                                     |
| `focusableWhenDisabled` | `boolean`                                                                                                 | `false`     | Keeps a disabled button in the tab order.                                    |
| `render`                | `ReactElement \| function`                                                                                | none        | Replaces the rendered element.                                               |
| `nativeButton`          | `boolean`                                                                                                 | `true`      | Set to `false` when `render` produces a non-button element, such as `<div>`. |
| `type`                  | `"button" \| "submit" \| "reset"`                                                                         | `"button"`  | Native button type.                                                          |

### buttonVariants

```ts
buttonVariants(options?: {
    variant?: "default" | "outline" | "secondary" | "ghost" | "destructive" | "link";
    size?: "xs" | "default" | "md" | "lg" | "xl" | "icon-xs" | "icon" | "icon-md" | "icon-lg" | "icon-xl";
    className?: string;
}): string;
```

Returns the class string. Use it to give a non-button element the look of a button.

### Attributes

| Attribute                  | Set on      | Effect                                                     |
| -------------------------- | ----------- | ---------------------------------------------------------- |
| `data-slot="button"`       | Button root | Set automatically. Use it to target buttons from parents.  |
| `data-icon="inline-start"` | Child icon  | Reduces start padding when an icon comes before the label. |
| `data-icon="inline-end"`   | Child icon  | Reduces end padding when an icon comes after the label.    |
| `aria-invalid`             | Button root | Adds a 2px destructive ring.                               |
| `aria-expanded`            | Button root | Holds the hover surface while a menu is open.              |

## Variants

Each variant maps to an Untitled UI button color.

| Variant       | Untitled UI           | Use for                                             | Surface                     | Text                                                |
| ------------- | --------------------- | --------------------------------------------------- | --------------------------- | --------------------------------------------------- |
| `default`     | `primary`             | The main action in a view. Use one per view.        | `bg-primary`                | `text-primary-foreground`                           |
| `outline`     | `secondary`           | Supporting actions beside a primary.                | `bg-card`, 1px `ring-input` | `text-foreground/80`, `text-foreground` on hover    |
| `secondary`   | None, from shadcn     | Quiet filled actions in dense layouts.              | `bg-secondary`              | `text-foreground/80`, `text-foreground` on hover    |
| `ghost`       | `tertiary`            | Low-emphasis actions, toolbars and table rows.      | None, `bg-accent` on hover  | `text-foreground/70`, `text-foreground/85` on hover |
| `destructive` | `primary-destructive` | Deleting or other actions that are hard to reverse. | `bg-destructive`            | `text-white`                                        |
| `link`        | `link-gray`           | Inline actions in text. No height or padding.       | None                        | `text-foreground/70`, underlined on hover           |

In dark mode, `destructive` uses `bg-destructive/60`, and `bg-destructive/50` on hover.

## Sizes

Default is 36px. Heights step by 4px.

| Size      | Height | Font size | Gap | Side padding | Padding beside icon | Icon |
| --------- | ------ | --------- | --- | ------------ | ------------------- | ---- |
| `xs`      | 32px   | 14px      | 4px | 12px         | 10px                | 16px |
| `default` | 36px   | 14px      | 4px | 14px         | 12px                | 20px |
| `md`      | 40px   | 14px      | 4px | 16px         | 14px                | 20px |
| `lg`      | 44px   | 16px      | 6px | 18px         | 16px                | 20px |
| `xl`      | 48px   | 16px      | 6px | 20px         | 18px                | 20px |

Icon-only sizes are square.

| Size      | Box  | Icon |
| --------- | ---- | ---- |
| `icon-xs` | 32px | 16px |
| `icon`    | 36px | 20px |
| `icon-md` | 40px | 20px |
| `icon-lg` | 44px | 20px |
| `icon-xl` | 48px | 20px |

The `link` variant removes height and padding at every size.

## Anatomy

The solid variants, `default` and `destructive`, stack five layers. From top to bottom:

| Layer     | Value                                                                  | Purpose                             |
| --------- | ---------------------------------------------------------------------- | ----------------------------------- |
| Label     | `font-medium`                                                          | Text and icons.                     |
| Highlight | `::before`, inset 1px, 7px radius, `border-white/12`, `mask-b-from-0%` | Light top edge that fades out.      |
| Edge      | `inset 0 -2px 0 rgb(0 0 0 / 0.05)`                                     | Lower lip; `ring-input` is the rim. |
| Surface   | `bg-primary` or `bg-destructive`                                       | Fill.                               |
| Shadow    | `0 1px 2px rgb(0 0 0 / 0.05)`                                          | Lift off the page.                  |

`outline` has the Edge and Shadow layers plus a 1px `ring-input`, with no Highlight. `secondary`, `ghost` and `link` are flat.

Icons are quieter than the label:

| Variant                                 | Rest                         | Hover                        |
| --------------------------------------- | ---------------------------- | ---------------------------- |
| `default`                               | `text-primary-foreground/60` | `text-primary-foreground/70` |
| `destructive`                           | `text-white/60`              | `text-white/70`              |
| `outline`, `secondary`, `ghost`, `link` | `text-foreground/40`         | `text-foreground/55`         |

## States

| State    | Treatment                                                                          |
| -------- | ---------------------------------------------------------------------------------- |
| Hover    | Variant surface and text change, 100ms linear.                                     |
| Pressed  | `scale-[0.98]`, skipped when `aria-haspopup` is present.                           |
| Focus    | 2px outline, 2px offset, `outline-ring`. `destructive` uses `outline-destructive`. |
| Disabled | 50% opacity, no pointer events.                                                    |
| Invalid  | 2px `ring-destructive/40`.                                                         |

Transitions cover `background-color`, `color`, `box-shadow`, `transform`, `opacity` and `text-decoration-color`.

## Required tokens

Button reads these CSS variables. The values are Gantry's theme.

```css
@theme inline {
    --color-primary: var(--primary);
    --color-primary-foreground: var(--primary-foreground);
    --color-secondary: var(--secondary);
    --color-foreground: var(--foreground);
    --color-card: var(--card);
    --color-accent: var(--accent);
    --color-input: var(--input);
    --color-ring: var(--ring);
    --color-destructive: var(--destructive);
    --radius-lg: var(--radius);
    --shadow-skeuomorphic: inset 0 -2px 0 rgb(0 0 0 / 0.05), 0 1px 2px rgb(0 0 0 / 0.05);
}

:root {
    --radius: 0.5rem;
    --background: #f5f5f5;
    --foreground: #171717;
    --card: #fbfbfb;
    --wash: #1717170d;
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
    --muted-foreground: #ecececa8;
    --destructive: oklch(0.704 0.191 22.216);
}

@layer base {
    button:not(:disabled),
    [role="button"]:not(:disabled) {
        cursor: pointer;
    }
}
```

The `cursor` rule is needed because Tailwind 4 buttons default to `cursor: default`.

## Differences from shadcn

| Topic        | shadcn                                  | Gantry                                                                        |
| ------------ | --------------------------------------- | ----------------------------------------------------------------------------- |
| Default size | 32px                                    | 36px                                                                          |
| Sizes        | `xs`, `sm`, `default`, `lg`             | `xs`, `default`, `md`, `lg`, `xl`. `sm` does not exist.                       |
| Icon sizes   | `icon-xs`, `icon-sm`, `icon`, `icon-lg` | `icon-xs`, `icon`, `icon-md`, `icon-lg`, `icon-xl`. `icon-sm` does not exist. |
| Icons        | `lucide-react`                          | `@untitledui/icons`                                                           |
| Destructive  | Soft tint                               | Solid fill with `text-white`                                                  |
| Focus        | 3px ring                                | 2px outline with a 2px offset                                                 |
| Press        | 1px downward shift                      | `scale-[0.98]`                                                                |

## Rules

- Do use `size="default"` or omit `size` for standard buttons.
- Do give every icon-only button an `aria-label`.
- Do not pass `size="sm"` or `size="icon-sm"`. They do not exist.
- Do not import icons from `lucide-react`.
- Do not use `<Button render={<a />} nativeButton={false} />` for links.
- Do not add a `loading` or `isLoading` prop. Use `disabled` with a spinning icon.
- Do not put more than one `default` variant in a view.
- Do not put a `size-*` class on an icon unless it should ignore the button's icon size.

## Source

`components/ui/button.tsx`

```tsx
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const solidButtonHighlight =
    "shadow-skeuomorphic before:pointer-events-none before:absolute before:inset-px before:rounded-[7px] before:border before:border-white/12 before:mask-b-from-0%";

const buttonVariants = cva(
    "group/button relative inline-flex shrink-0 items-center justify-center rounded-lg font-medium whitespace-nowrap transition-[background-color,color,box-shadow,transform,opacity,text-decoration-color] duration-100 ease-linear select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:not-aria-[haspopup]:scale-[0.98] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-2 aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-colors [&_svg]:duration-100 [&_svg]:ease-linear [&_svg:not([class*='size-'])]:size-5",
    {
        variants: {
            variant: {
                default: `bg-primary text-primary-foreground hover:bg-primary/90 [&_svg]:text-primary-foreground/60 hover:[&_svg]:text-primary-foreground/70 ${solidButtonHighlight}`,
                outline:
                    "bg-card text-foreground/80 shadow-skeuomorphic ring-1 ring-input ring-inset hover:bg-[color-mix(in_srgb,var(--card),var(--foreground)_4%)] hover:text-foreground aria-expanded:bg-[color-mix(in_srgb,var(--card),var(--foreground)_4%)] [&_svg]:text-foreground/40 hover:[&_svg]:text-foreground/55",
                secondary:
                    "bg-secondary text-foreground/80 hover:bg-[color-mix(in_srgb,var(--secondary),var(--foreground)_6%)] hover:text-foreground aria-expanded:bg-[color-mix(in_srgb,var(--secondary),var(--foreground)_6%)] [&_svg]:text-foreground/40 hover:[&_svg]:text-foreground/55",
                ghost: "text-foreground/70 hover:bg-accent hover:text-foreground/85 aria-expanded:bg-accent aria-expanded:text-foreground/85 [&_svg]:text-foreground/40 hover:[&_svg]:text-foreground/55",
                destructive: `bg-destructive text-white hover:bg-destructive/90 focus-visible:outline-destructive dark:bg-destructive/60 dark:hover:bg-destructive/50 [&_svg]:text-white/60 hover:[&_svg]:text-white/70 ${solidButtonHighlight}`,
                link: "rounded text-foreground/70 underline decoration-transparent underline-offset-4 hover:text-foreground/85 hover:decoration-foreground/40 [&_svg]:text-foreground/40 hover:[&_svg]:text-foreground/55",
            },
            size: {
                xs: "h-8 gap-1 px-3 text-sm has-data-[icon=inline-end]:pe-2.5 has-data-[icon=inline-start]:ps-2.5 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='size-'])]:stroke-[2.25px]",
                default:
                    "h-9 gap-1 px-3.5 text-sm has-data-[icon=inline-end]:pe-3 has-data-[icon=inline-start]:ps-3",
                md: "h-10 gap-1 px-4 text-sm has-data-[icon=inline-end]:pe-3.5 has-data-[icon=inline-start]:ps-3.5",
                lg: "h-11 gap-1.5 px-4.5 text-base has-data-[icon=inline-end]:pe-4 has-data-[icon=inline-start]:ps-4",
                xl: "h-12 gap-1.5 px-5 text-base has-data-[icon=inline-end]:pe-4.5 has-data-[icon=inline-start]:ps-4.5",
                "icon-xs": "size-8 [&_svg:not([class*='size-'])]:size-4",
                icon: "size-9",
                "icon-md": "size-10",
                "icon-lg": "size-11",
                "icon-xl": "size-12",
            },
        },
        compoundVariants: [{ variant: "link", className: "h-auto p-0" }],
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    },
);

function Button({
    className,
    variant = "default",
    size = "default",
    ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
    return (
        <ButtonPrimitive
            data-slot="button"
            className={cn(buttonVariants({ variant, size, className }))}
            {...props}
        />
    );
}

export { Button, buttonVariants };
```

## Links

- Interactive page: `/components/button`
- Base UI Button: https://base-ui.com/react/components/button
- shadcn Button: https://ui.shadcn.com/docs/components/base/button
