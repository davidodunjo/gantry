---
title: Pagination
description: Moves between pages of results. A shadcn-compatible Pagination with the Untitled UI look.
base: base
component: true
---

# Pagination

Moves between pages of results. Gantry's Pagination keeps shadcn's seven exports and applies Untitled UI's page row: Previous at the start, numbered pages in the middle, Next at the end, in a monochrome theme. The current-page highlight slides to the new page on a Motion spring.

## Quick reference

```tsx
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination";

<Pagination>
    <PaginationContent>
        <PaginationItem>
            <PaginationPrevious href="?page=1" />
        </PaginationItem>
        <PaginationItem>
            <PaginationLink href="?page=1" isActive>
                1
            </PaginationLink>
        </PaginationItem>
        <PaginationItem>
            <PaginationLink href="?page=2">2</PaginationLink>
        </PaginationItem>
        <PaginationItem>
            <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
            <PaginationNext href="?page=2" />
        </PaginationItem>
    </PaginationContent>
</Pagination>;
```

- Every link renders an `<a>`. Pass `href`, or handle `onClick` and call `preventDefault`.
- `isActive` marks the current page with `aria-current="page"`.
- Previous and Next fill the space on either side, so the pages stay centred.
- Previous and Next hide their text below 640px and keep the arrow.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/pagination
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/pagination.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add @untitledui/icons cn motion
```

2. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Add [Button](/components/button.md) if you have not.

4. Save the source in the [Source](#source) section as `components/ui/pagination.tsx`.

5. Update the import paths to match your project.

## Usage

### Round pages

```tsx
<PaginationLink href="?page=2" shape="round">
    2
</PaginationLink>
```

### Client-side

```tsx
<PaginationLink
    href="#"
    isActive={page === 3}
    onClick={(event) => {
        event.preventDefault();
        setPage(3);
    }}
>
    3
</PaginationLink>
```

### Custom labels

```tsx
<PaginationPrevious href="?page=1" text="Back" />
```

## API reference

### Pagination

Accepts every native `<nav>` attribute. `aria-label` defaults to `"pagination"`.

### PaginationContent, PaginationItem

Accept every native `<ul>` and `<li>` attribute.

### PaginationLink

Accepts every native `<a>` attribute.

| Prop       | Type                  | Default    | Description                                    |
| ---------- | --------------------- | ---------- | ---------------------------------------------- |
| `isActive` | `boolean`             | `false`    | Marks the current page.                        |
| `shape`    | `"square" \| "round"` | `"square"` | `rounded-lg` or `rounded-full`, from Untitled. |
| `size`     | Button size           | `"icon"`   | Link size.                                     |

### PaginationPrevious, PaginationNext

Accept every `PaginationLink` prop, plus `text` (defaults `"Previous"` and `"Next"`).

### PaginationEllipsis

Accepts every native `<span>` attribute. Hidden from screen readers, with "More pages" for them instead.

### Attributes

| Attribute                         | Set on | Effect                        |
| --------------------------------- | ------ | ----------------------------- |
| `data-slot="pagination"`          | Nav    | Set automatically.            |
| `data-slot="pagination-link"`     | Link   | Set automatically.            |
| `data-slot="pagination-previous"` | Link   | Pushes the link to the start. |
| `data-slot="pagination-next"`     | Link   | Pushes the link to the end.   |
| `data-active`                     | Link   | Present on the current page.  |
| `aria-current="page"`             | Link   | Present on the current page.  |

## Variants

Pagination has no variants. `shape` picks square or round page buttons.

## Sizes

Pagination has one size, from Untitled: 36px page buttons with 14px text, 2px apart.

## Anatomy

| Part     | Value                                                  | Purpose            |
| -------- | ------------------------------------------------------ | ------------------ |
| Row      | `flex w-full justify-center gap-0.5`                   | Holds the links.   |
| Page     | Ghost icon Button, `font-medium text-muted-foreground` | One page.          |
| Current  | `bg-accent` behind the link, `text-foreground/80`      | Marks the page.    |
| Arrows   | `ArrowLeft`, `ArrowRight`, flipped in RTL              | Previous and next. |
| Ellipsis | `…`, 36px box, `text-muted-foreground`                 | Skipped pages.     |

## States

| State   | Treatment                                                                  |
| ------- | -------------------------------------------------------------------------- |
| Hover   | `bg-accent`, text to `text-foreground/80`.                                 |
| Current | Highlight slides from the old page on a 350ms spring with a slight bounce. |
| Focus   | 2px `outline-ring` outline, offset 2px.                                    |

## Required tokens

Pagination reads these CSS variables. The values are Gantry's theme.

```css
@theme inline {
    --color-accent: var(--accent);
    --color-ring: var(--ring);
    --color-foreground: var(--foreground);
    --color-muted-foreground: var(--muted-foreground);
}

:root {
    --foreground: #171717;
    --muted-foreground: #171717b0;
    --wash: #1717170d;
    --accent: var(--wash);
    --ring: var(--muted-foreground);
}

.dark {
    --foreground: #ececec;
    --muted-foreground: #ecececa8;
    --wash: #ececec12;
}
```

## Differences from shadcn

| Topic    | shadcn                      | Gantry                                           |
| -------- | --------------------------- | ------------------------------------------------ |
| Layout   | Everything centred together | Previous and Next at the edges, from Untitled    |
| Current  | Outline button, snaps       | Shaded background that slides on a Motion spring |
| Arrows   | Chevrons                    | `ArrowLeft` and `ArrowRight`, from Untitled      |
| Shape    | Square only                 | `square` or `round`, from Untitled               |
| Ellipsis | Dots icon                   | `…` glyph, from Untitled                         |
| Icons    | Lucide                      | `@untitledui/icons`                              |

## Rules

- Do mark exactly one link `isActive`.
- Do keep the number of visible items the same as the page changes, so the row does not shift.
- Do not show Pagination for a single page.

## Source

`components/ui/pagination.tsx`

```tsx
import { ArrowLeft, ArrowRight } from "@untitledui/icons";
import { cn } from "cn";
import { LayoutGroup, motion } from "motion/react";
import { type ComponentProps, useId } from "react";
import { Button } from "@/components/ui/button";

const currentTransition = { type: "spring", bounce: 0.15, duration: 0.35 } as const;

function Pagination({ className, children, ...props }: ComponentProps<"nav">) {
    const layoutId = useId();

    return (
        <nav
            aria-label="pagination"
            data-slot="pagination"
            className={cn("mx-auto flex w-full justify-center", className)}
            {...props}
        >
            <LayoutGroup id={layoutId}>{children}</LayoutGroup>
        </nav>
    );
}

function PaginationContent({ className, ...props }: ComponentProps<"ul">) {
    return (
        <ul
            data-slot="pagination-content"
            className={cn(
                "flex w-full items-center justify-center gap-0.5 [&>li:has(>[data-slot=pagination-next])]:flex [&>li:has(>[data-slot=pagination-next])]:flex-1 [&>li:has(>[data-slot=pagination-next])]:justify-end [&>li:has(>[data-slot=pagination-previous])]:flex-1",
                className,
            )}
            {...props}
        />
    );
}

function PaginationItem({ ...props }: ComponentProps<"li">) {
    return <li data-slot="pagination-item" {...props} />;
}

type PaginationLinkProps = {
    isActive?: boolean;
    shape?: "square" | "round";
} & Pick<ComponentProps<typeof Button>, "size"> &
    ComponentProps<"a">;

function PaginationLink({
    className,
    isActive,
    shape = "square",
    size = "icon",
    children,
    ...props
}: PaginationLinkProps) {
    return (
        <Button
            variant="ghost"
            size={size}
            className={cn(
                "isolate font-medium text-muted-foreground hover:text-foreground/80 data-active:text-foreground/80 data-active:hover:bg-transparent [&_svg]:text-current hover:[&_svg]:text-current",
                shape === "round" && "rounded-full",
                className,
            )}
            nativeButton={false}
            render={
                <a
                    aria-current={isActive ? "page" : undefined}
                    data-slot="pagination-link"
                    data-active={isActive || undefined}
                    {...props}
                />
            }
        >
            {isActive && (
                <motion.span
                    aria-hidden="true"
                    layoutId="pagination-current"
                    transition={currentTransition}
                    className="absolute inset-0 -z-10 rounded-[inherit] bg-accent"
                />
            )}
            {children}
        </Button>
    );
}

function PaginationPrevious({
    className,
    text = "Previous",
    ...props
}: ComponentProps<typeof PaginationLink> & { text?: string }) {
    return (
        <PaginationLink
            aria-label="Go to previous page"
            size="default"
            data-slot="pagination-previous"
            className={cn("text-foreground/70", className)}
            {...props}
        >
            <ArrowLeft data-icon="inline-start" className="rtl:rotate-180" />
            <span className="hidden sm:block">{text}</span>
        </PaginationLink>
    );
}

function PaginationNext({
    className,
    text = "Next",
    ...props
}: ComponentProps<typeof PaginationLink> & { text?: string }) {
    return (
        <PaginationLink
            aria-label="Go to next page"
            size="default"
            data-slot="pagination-next"
            className={cn("text-foreground/70", className)}
            {...props}
        >
            <span className="hidden sm:block">{text}</span>
            <ArrowRight data-icon="inline-end" className="rtl:rotate-180" />
        </PaginationLink>
    );
}

function PaginationEllipsis({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            aria-hidden
            data-slot="pagination-ellipsis"
            className={cn(
                "flex size-9 items-center justify-center text-sm text-muted-foreground",
                className,
            )}
            {...props}
        >
            …<span className="sr-only">More pages</span>
        </span>
    );
}

export {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
};
```

## Links

- Interactive page: `/components/pagination`
- shadcn Pagination: https://ui.shadcn.com/docs/components/base/pagination
