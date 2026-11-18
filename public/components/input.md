---
title: Input
description: Takes a single line of text. A shadcn-compatible Input with the Untitled UI look.
base: base
component: true
---

# Input

Takes a single line of text. Gantry's Input keeps shadcn's `Input` export, built on Base UI, and adds sizes and the Untitled UI field style in a monochrome theme.

## Quick reference

```tsx
import { Input, inputVariants } from "@/components/ui/input";

<Input type="email" placeholder="you@example.com" aria-label="Email" />;
```

- Default size: `default`, which is 36px tall.
- `size` is the visual size. It replaces the native numeric `size` attribute.
- Mark errors with `aria-invalid`. Input has no `error` prop.
- Every input needs a visible label or an `aria-label`.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/input
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/input.json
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

2. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Save the source in the [Source](#source) section as `components/ui/input.tsx`.

4. Update the import paths to match your project.

## Usage

### Sizes

```tsx
<Input placeholder="Default" aria-label="Default" />
<Input size="md" placeholder="Medium" aria-label="Medium" />
<Input size="lg" placeholder="Large" aria-label="Large" />
```

### With a label

```tsx
<label htmlFor="email" className="text-sm font-medium">
    Email
</label>
<Input id="email" type="email" />
```

### Controlled

`onValueChange` receives the string directly. `onChange` also works and receives the event.

```tsx
const [email, setEmail] = useState("");

<Input value={email} onValueChange={setEmail} aria-label="Email" />;
```

### Invalid

```tsx
<Input aria-invalid defaultValue="not-an-email" aria-label="Email" />
```

### Disabled

```tsx
<Input disabled placeholder="Unavailable" aria-label="Unavailable" />
```

### File

```tsx
<Input type="file" aria-label="Upload a file" />
```

## API reference

### Input

Accepts every prop of Base UI's `Input` and every native `<input>` attribute except the numeric `size`.

| Prop            | Type                               | Default     | Description                                 |
| --------------- | ---------------------------------- | ----------- | ------------------------------------------- |
| `size`          | `"default" \| "md" \| "lg"`        | `"default"` | Height, padding and text size.              |
| `className`     | `string`                           | none        | Merged last, so its classes win conflicts.  |
| `value`         | `string \| number \| string[]`     | none        | Controlled value.                           |
| `defaultValue`  | `string \| number \| string[]`     | none        | Initial uncontrolled value.                 |
| `onValueChange` | `(value: string, details) => void` | none        | Called with the new string on every change. |
| `disabled`      | `boolean`                          | `false`     | Dims the field and ignores interaction.     |
| `render`        | `ReactElement \| function`         | none        | Replaces the rendered element.              |

### inputVariants

```ts
inputVariants(options?: {
    size?: "default" | "md" | "lg";
    className?: string;
}): string;
```

Returns the class string. Use it to give another element the look of an input.

### Attributes

| Attribute           | Set on | Effect                                                   |
| ------------------- | ------ | -------------------------------------------------------- |
| `data-slot="input"` | Input  | Set automatically. Use it to target inputs from parents. |
| `aria-invalid`      | Input  | Changes the ring to `ring-destructive/40`.               |
| `data-disabled`     | Input  | Set by Base UI when disabled.                            |
| `data-focused`      | Input  | Set by Base UI while focused.                            |
| `data-filled`       | Input  | Set by Base UI when the field has a value.               |
| `data-dirty`        | Input  | Set by Base UI after the value changes.                  |
| `data-touched`      | Input  | Set by Base UI after the field loses focus.              |

## Sizes

| Size      | Height | Font size | Side padding |
| --------- | ------ | --------- | ------------ |
| `default` | 36px   | 14px      | 12px         |
| `md`      | 40px   | 16px      | 12px         |
| `lg`      | 44px   | 16px      | 14px         |

Inputs fill their container. Set a width with `className`.

## Anatomy

| Layer   | Value                         | Purpose            |
| ------- | ----------------------------- | ------------------ |
| Surface | `bg-card`, `rounded-lg` (8px) | Fill.              |
| Edge    | 1px inset `ring-input`        | Field boundary.    |
| Shadow  | `shadow-xs`                   | Lift off the page. |

## States

| State             | Treatment                                                   |
| ----------------- | ----------------------------------------------------------- |
| Focus             | Ring grows to 2px `ring-ring`, 100ms linear.                |
| Invalid           | 1px `ring-destructive/40`.                                  |
| Invalid and focus | 2px `ring-destructive`.                                     |
| Disabled          | `bg-secondary`, `text-muted-foreground`, no pointer events. |

## Required tokens

Input reads these CSS variables. The values are Gantry's theme.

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

| Topic    | shadcn         | Gantry                                                       |
| -------- | -------------- | ------------------------------------------------------------ |
| Sizes    | No `size` prop | `default`, `md`, `lg`. `size` replaces the native attribute. |
| Disabled | 50% opacity    | `bg-secondary` with muted text                               |
| Edge     | Border         | 1px inset ring, which grows to 2px on focus                  |

## Rules

- Do give every input a visible label or an `aria-label`.
- Do use `aria-invalid` for errors and show the message in text nearby.
- Do use `Textarea` for more than one line.
- Do not pass a number to `size`. Use `className` for width.
- Do not pass `size="sm"`. It does not exist.
- Do not add an `error` or `isInvalid` prop.

## Source

`components/ui/input.tsx`

```tsx
import { Input as InputPrimitive } from "@base-ui/react/input";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const inputVariants = cva(
    "w-full min-w-0 rounded-lg bg-card text-foreground shadow-xs ring-1 ring-input transition-shadow duration-feedback ease-feedback outline-none ring-inset file:inline-flex file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-secondary disabled:text-muted-foreground aria-invalid:ring-destructive/40 aria-invalid:focus-visible:ring-destructive",
    {
        variants: {
            size: {
                default: "h-9 px-3 text-sm",
                md: "h-10 px-3 text-base",
                lg: "h-11 px-3.5 text-base",
            },
        },
        defaultVariants: {
            size: "default",
        },
    },
);

function Input({
    className,
    size = "default",
    ...props
}: Omit<InputPrimitive.Props, "size"> & VariantProps<typeof inputVariants>) {
    return (
        <InputPrimitive
            data-slot="input"
            className={cn(inputVariants({ size, className }))}
            {...props}
        />
    );
}

export { Input, inputVariants };
```

## Links

- Interactive page: `/components/input`
- Base UI Input: https://base-ui.com/react/components/input
- shadcn Input: https://ui.shadcn.com/docs/components/base/input
