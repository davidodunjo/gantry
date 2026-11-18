---
title: Breadcrumb
description: Shows where a page sits in the site. A shadcn-compatible Breadcrumb with the Untitled UI look.
base: base
component: true
---

# Breadcrumb

Shows where a page sits in the site. Gantry's Breadcrumb keeps shadcn's seven parts and takes Untitled UI's text breadcrumbs, with `@untitledui/icons` chevrons.

## Quick reference

```tsx
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

<Breadcrumb>
    <BreadcrumbList>
        <BreadcrumbItem>
            <BreadcrumbLink href="/settings">Settings</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
            <BreadcrumbPage>Team</BreadcrumbPage>
        </BreadcrumbItem>
    </BreadcrumbList>
</Breadcrumb>;
```

- `BreadcrumbSeparator` draws a chevron unless it has children.
- `BreadcrumbLink` takes `render`, so router links work.
- The last item is a `BreadcrumbPage`, not a link.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/breadcrumb
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/breadcrumb.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add @base-ui/react cn @untitledui/icons
```

2. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Save the source in the [Source](#source) section as `components/ui/breadcrumb.tsx`.

4. Update the import paths to match your project.

## Usage

### Home icon

```tsx
<BreadcrumbLink href="/" aria-label="Home">
    <HomeLine />
</BreadcrumbLink>
```

### Slash separator

```tsx
<BreadcrumbSeparator>
    <SlashDivider />
</BreadcrumbSeparator>
```

### Collapsed path

```tsx
<BreadcrumbItem>
    <BreadcrumbEllipsis />
</BreadcrumbItem>
```

### Router links

```tsx
<BreadcrumbLink render={<Link to="/settings" />}>Settings</BreadcrumbLink>
```

## API reference

### Breadcrumb

Accepts every native `<nav>` attribute and sets `aria-label="breadcrumb"`.

### BreadcrumbList, BreadcrumbItem

Accept every native `<ol>` and `<li>` attribute.

### BreadcrumbLink

Accepts every native `<a>` attribute.

| Prop     | Type                       | Default | Description                    |
| -------- | -------------------------- | ------- | ------------------------------ |
| `render` | `ReactElement \| function` | none    | Replaces the rendered element. |

### BreadcrumbPage

Accepts every native `<span>` attribute. Sets `role="link"`, `aria-disabled` and `aria-current="page"`.

### BreadcrumbSeparator

Accepts every native `<li>` attribute. Pass children to replace the chevron.

### BreadcrumbEllipsis

Accepts every native `<span>` attribute. It is decorative, so a trigger around it needs its own `aria-label`.

### Attributes

Each part sets `data-slot` to its kebab-case name, such as `breadcrumb-link`.

## Variants

Breadcrumb has no variants.

## Sizes

Breadcrumb has one size: 14px text, 16px separators and 20px icons.

## Anatomy

```text
Breadcrumb
└── BreadcrumbList
    ├── BreadcrumbItem > BreadcrumbLink
    ├── BreadcrumbSeparator
    ├── BreadcrumbItem > BreadcrumbEllipsis (optional)
    └── BreadcrumbItem > BreadcrumbPage
```

## States

| State | Treatment                                       |
| ----- | ----------------------------------------------- |
| Hover | Links go to `text-foreground/80`, 100ms linear. |
| Focus | 2px outline, 2px offset, `outline-ring`.        |

## Required tokens

```css
@theme inline {
    --color-foreground: var(--foreground);
    --color-muted-foreground: var(--muted-foreground);
    --color-ring: var(--ring);
}

:root {
    --foreground: #171717;
    --muted-foreground: #171717b0;
    --ring: var(--muted-foreground);
}

.dark {
    --foreground: #ececec;
    --muted-foreground: #ecececa8;
}
```

## Differences from shadcn

| Topic  | shadcn          | Gantry                        |
| ------ | --------------- | ----------------------------- |
| Weight | Normal          | `font-medium`                 |
| Gap    | 6px             | 6px, 8px from `md`            |
| Icons  | `lucide-react`  | `@untitledui/icons`           |
| Focus  | Browser default | 2px outline with a 2px offset |

## Rules

- Do end the list with `BreadcrumbPage`.
- Do give an icon-only link an `aria-label`.
- Do not use `Breadcrumb` for steps in a process.
- Do not import icons from `lucide-react`.

## Source

`components/ui/breadcrumb.tsx`

```tsx
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { ChevronRight, DotsHorizontal } from "@untitledui/icons";
import { cn } from "cn";
import type { ComponentProps } from "react";

function Breadcrumb({ className, ...props }: ComponentProps<"nav">) {
    return <nav aria-label="breadcrumb" data-slot="breadcrumb" className={className} {...props} />;
}

function BreadcrumbList({ className, ...props }: ComponentProps<"ol">) {
    return (
        <ol
            data-slot="breadcrumb-list"
            className={cn(
                "flex flex-wrap items-center gap-1.5 text-sm wrap-break-word text-muted-foreground md:gap-2",
                className,
            )}
            {...props}
        />
    );
}

function BreadcrumbItem({ className, ...props }: ComponentProps<"li">) {
    return (
        <li
            data-slot="breadcrumb-item"
            className={cn("inline-flex items-center gap-1", className)}
            {...props}
        />
    );
}

function BreadcrumbLink({ className, render, ...props }: useRender.ComponentProps<"a">) {
    return useRender({
        defaultTagName: "a",
        props: mergeProps<"a">(
            {
                className: cn(
                    "inline-flex items-center gap-1 rounded-md font-medium transition-colors duration-feedback ease-feedback hover:text-foreground/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&_svg]:size-5 [&_svg]:shrink-0",
                    className,
                ),
            },
            props,
        ),
        render,
        state: {
            slot: "breadcrumb-link",
        },
    });
}

function BreadcrumbPage({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="breadcrumb-page"
            role="link"
            aria-disabled="true"
            aria-current="page"
            className={cn("font-medium text-foreground/80", className)}
            {...props}
        />
    );
}

function BreadcrumbSeparator({ children, className, ...props }: ComponentProps<"li">) {
    return (
        <li
            data-slot="breadcrumb-separator"
            role="presentation"
            aria-hidden="true"
            className={cn("text-foreground/30 [&>svg]:size-4 [&>svg]:stroke-[2.25px]", className)}
            {...props}
        >
            {children ?? <ChevronRight className="rtl:rotate-180" />}
        </li>
    );
}

function BreadcrumbEllipsis({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="breadcrumb-ellipsis"
            role="presentation"
            aria-hidden="true"
            className={cn("flex size-5 items-center justify-center [&>svg]:size-4", className)}
            {...props}
        >
            <DotsHorizontal />
            <span className="sr-only">More</span>
        </span>
    );
}

export {
    Breadcrumb,
    BreadcrumbList,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbPage,
    BreadcrumbSeparator,
    BreadcrumbEllipsis,
};
```

## Links

- Interactive page: `/components/breadcrumb`
- Untitled UI breadcrumbs: https://www.untitledui.com/react/components/breadcrumbs
- shadcn Breadcrumb: https://ui.shadcn.com/docs/components/base/breadcrumb
