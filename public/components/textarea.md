---
title: Textarea
description: Takes several lines of text. A shadcn-compatible Textarea with the Untitled UI look.
base: base
component: true
---

# Textarea

Takes several lines of text. Gantry's Textarea keeps shadcn's `Textarea` export, a styled native `<textarea>`, and adds sizes and the Untitled UI field style in a monochrome theme.

## Quick reference

```tsx
import { Textarea, textareaVariants } from "@/components/ui/textarea";

<Textarea placeholder="Add a note" aria-label="Note" />;
```

- Default size: `default`, with 14px text and 12px padding.
- The field starts 64px tall and grows with its content through `field-sizing-content`.
- It is a native `<textarea>`, so it uses `onChange`, not `onValueChange`.
- Mark errors with `aria-invalid`. Textarea has no `error` prop.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/textarea
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/textarea.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add class-variance-authority cn
```

2. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Save the source in the [Source](#source) section as `components/ui/textarea.tsx`.

4. Update the import paths to match your project.

## Usage

### Sizes

```tsx
<Textarea placeholder="Default" aria-label="Default" />
<Textarea size="md" placeholder="Medium" aria-label="Medium" />
```

### With a label

```tsx
<label htmlFor="message" className="text-sm font-medium">
    Message
</label>
<Textarea id="message" />
```

### Controlled

```tsx
const [message, setMessage] = useState("");

<Textarea
    value={message}
    onChange={(event) => setMessage(event.target.value)}
    aria-label="Message"
/>;
```

### Limit the height

Growth has no upper limit by default. Add a `max-h-*` class, and the field scrolls past it.

```tsx
<Textarea className="max-h-40" aria-label="Message" />
```

### Invalid

```tsx
<Textarea aria-invalid defaultValue="Too short" aria-label="Message" />
```

### Disabled

```tsx
<Textarea disabled placeholder="Unavailable" aria-label="Unavailable" />
```

## API reference

### Textarea

Accepts every native `<textarea>` attribute.

| Prop        | Type                | Default     | Description                                |
| ----------- | ------------------- | ----------- | ------------------------------------------ |
| `size`      | `"default" \| "md"` | `"default"` | Padding and text size.                     |
| `className` | `string`            | none        | Merged last, so its classes win conflicts. |
| `disabled`  | `boolean`           | `false`     | Dims the field and ignores input.          |

### textareaVariants

```ts
textareaVariants(options?: {
    size?: "default" | "md";
    className?: string;
}): string;
```

Returns the class string. Use it to give another element the look of a textarea.

### Attributes

| Attribute              | Set on   | Effect                                                      |
| ---------------------- | -------- | ----------------------------------------------------------- |
| `data-slot="textarea"` | Textarea | Set automatically. Use it to target textareas from parents. |
| `aria-invalid`         | Textarea | Changes the ring to `ring-destructive/40`.                  |

## Sizes

| Size      | Font size | Padding                     | Minimum height |
| --------- | --------- | --------------------------- | -------------- |
| `default` | 14px      | 12px                        | 64px           |
| `md`      | 16px      | 14px sides, 12px top/bottom | 64px           |

Textareas fill their container. Set a width with `className`.

## Anatomy

| Layer   | Value                         | Purpose            |
| ------- | ----------------------------- | ------------------ |
| Surface | `bg-card`, `rounded-lg` (8px) | Fill.              |
| Edge    | 1px inset `ring-input`        | Field boundary.    |
| Shadow  | `shadow-xs`                   | Lift off the page. |

## States

| State             | Treatment                                    |
| ----------------- | -------------------------------------------- |
| Focus             | Ring grows to 2px `ring-ring`, 100ms linear. |
| Invalid           | 1px `ring-destructive/40`.                   |
| Invalid and focus | 2px `ring-destructive`.                      |
| Disabled          | `bg-secondary`, `text-muted-foreground`.     |

## Required tokens

Textarea reads these CSS variables. The values are Gantry's theme.

```css
@theme inline {
    --color-foreground: var(--foreground);
    --color-muted-foreground: var(--muted-foreground);
    --color-card: var(--card);
    --color-secondary: var(--secondary);
    --color-input: var(--input);
    --color-ring: var(--ring);
    --color-destructive: var(--destructive);
    --radius-lg: var(--radius);
}

:root {
    --radius: 0.5rem;
    --foreground: #171717;
    --muted-foreground: #171717b0;
    --card: #fbfbfb;
    --wash: #1717170d;
    --destructive: oklch(0.577 0.245 27.325);
    --secondary: var(--wash);
    --input: color-mix(in srgb, var(--foreground) 18%, transparent);
    --ring: var(--muted-foreground);
}

.dark {
    --foreground: #ececec;
    --muted-foreground: #ecececa8;
    --card: #1a1a1a;
    --wash: #ececec12;
    --destructive: oklch(0.704 0.191 22.216);
}
```

## Differences from shadcn

| Topic    | shadcn         | Gantry                                      |
| -------- | -------------- | ------------------------------------------- |
| Sizes    | No `size` prop | `default`, `md`                             |
| Disabled | 50% opacity    | `bg-secondary` with muted text              |
| Edge     | Border         | 1px inset ring, which grows to 2px on focus |

## Rules

- Do give every textarea a visible label or an `aria-label`.
- Do use `aria-invalid` for errors and show the message in text nearby.
- Do use `Input` for a single line.
- Do not use `onValueChange`. This is a native element.
- Do not pass `size="sm"` or `size="lg"`. They do not exist.
- Do not set a fixed `rows` height unless the field should not grow.

## Source

`components/ui/textarea.tsx`

```tsx
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps } from "react";

const textareaVariants = cva(
    "flex field-sizing-content min-h-16 w-full scroll-py-3 rounded-lg bg-card text-foreground shadow-xs ring-1 ring-input transition-shadow duration-feedback ease-feedback outline-none ring-inset placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:bg-secondary disabled:text-muted-foreground aria-invalid:ring-destructive/40 aria-invalid:focus-visible:ring-destructive",
    {
        variants: {
            size: {
                default: "p-3 text-sm",
                md: "px-3.5 py-3 text-base",
            },
        },
        defaultVariants: {
            size: "default",
        },
    },
);

function Textarea({
    className,
    size = "default",
    ...props
}: ComponentProps<"textarea"> & VariantProps<typeof textareaVariants>) {
    return (
        <textarea
            data-slot="textarea"
            className={cn(textareaVariants({ size, className }))}
            {...props}
        />
    );
}

export { Textarea, textareaVariants };
```

## Links

- Interactive page: `/components/textarea`
- shadcn Textarea: https://ui.shadcn.com/docs/components/base/textarea
