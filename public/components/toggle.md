---
title: Toggle
description: Turns an option on or off with one button. A shadcn-compatible Toggle with the Untitled UI look.
base: base
component: true
---

# Toggle

Turns an option on or off with one button. Gantry's Toggle keeps shadcn's `Toggle` and `toggleVariants`, built on Base UI, and uses Untitled UI's button sizes and secondary button surface. Toggle Group builds its items from the same `toggleVariants`.

## Quick reference

```tsx
import { Bookmark } from "@untitledui/icons";
import { Toggle } from "@/components/ui/toggle";

<Toggle aria-label="Bookmark">
    <Bookmark data-icon="inline-start" />
    Bookmark
</Toggle>;
```

- `aria-pressed` and `data-pressed` follow the pressed state.
- Use an `icon` size and an `aria-label` for an icon-only toggle.
- The pressed fill fades in over 100ms.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/toggle
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/toggle.json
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

3. Save the source in the [Source](#source) section as `components/ui/toggle.tsx`.

4. Update the import paths to match your project.

## Usage

### Icon only

```tsx
<Toggle aria-label="Bookmark" size="icon">
    <Bookmark />
</Toggle>
```

### Outline

```tsx
<Toggle variant="outline" aria-label="Bookmark">
    ...
</Toggle>
```

### Controlled

```tsx
const [pressed, setPressed] = useState(false);

<Toggle pressed={pressed} onPressedChange={setPressed} aria-label="Bookmark">
    ...
</Toggle>;
```

## API reference

### Toggle

Accepts every prop of Base UI's `Toggle`.

| Prop              | Type                                                            | Default     | Description                                |
| ----------------- | --------------------------------------------------------------- | ----------- | ------------------------------------------ |
| `variant`         | `"default" \| "outline"`                                        | `"default"` | Surface style.                             |
| `size`            | `"default" \| "md" \| "lg" \| "icon" \| "icon-md" \| "icon-lg"` | `"default"` | Height and padding.                        |
| `pressed`         | `boolean`                                                       | none        | Controlled pressed state.                  |
| `defaultPressed`  | `boolean`                                                       | `false`     | Initial uncontrolled state.                |
| `onPressedChange` | `(pressed, details) => void`                                    | none        | Called when the state changes.             |
| `disabled`        | `boolean`                                                       | `false`     | Blocks interaction.                        |
| `className`       | `string`                                                        | none        | Merged last, so its classes win conflicts. |

### toggleVariants

The `cva` function behind Toggle and Toggle Group items. Call it to style another element as a toggle.

### Attributes

| Attribute            | Set on | Effect                    |
| -------------------- | ------ | ------------------------- |
| `data-slot="toggle"` | Root   | Set automatically.        |
| `aria-pressed`       | Root   | Set by Base UI.           |
| `data-pressed`       | Root   | Applies the pressed fill. |
| `data-disabled`      | Root   | Set by Base UI.           |

## Variants

| Variant   | Look                                                                                                         |
| --------- | ------------------------------------------------------------------------------------------------------------ |
| `default` | Transparent. Hover and pressed fill with `bg-accent`.                                                        |
| `outline` | Untitled's secondary button: `bg-card`, `ring-input`, skeuomorphic shadow. Pressed darkens by 6% foreground. |

## Sizes

From Untitled's button sizes, renamed so the smallest is `default`.

| Size      | Height      | Padding | Text        | Icon |
| --------- | ----------- | ------- | ----------- | ---- |
| `default` | 36px        | 14px    | `text-sm`   | 20px |
| `md`      | 40px        | 16px    | `text-sm`   | 20px |
| `lg`      | 44px        | 18px    | `text-base` | 20px |
| `icon`    | 36px square | none    | none        | 20px |
| `icon-md` | 40px square | none    | none        | 20px |
| `icon-lg` | 44px square | none    | none        | 20px |

## Anatomy

| Part | Value                                             | Purpose           |
| ---- | ------------------------------------------------- | ----------------- |
| Root | `rounded-lg`, `font-medium`, `text-foreground/80` | The button.       |
| Icon | `text-foreground/40`, `/55` on hover and pressed  | Shows the option. |

## States

| State    | Treatment                                              |
| -------- | ------------------------------------------------------ |
| Hover    | Fill appears, icon brightens.                          |
| Pressed  | Fill stays, text turns `text-foreground`, icon at 55%. |
| Focus    | 2px `outline-ring`, 2px offset.                        |
| Disabled | 50% opacity, no pointer events.                        |

## Required tokens

Toggle reads these CSS variables. The values are Gantry's theme.

```css
@theme inline {
    --color-card: var(--card);
    --color-accent: var(--accent);
    --color-foreground: var(--foreground);
    --color-input: var(--input);
    --color-ring: var(--ring);
    --shadow-skeuomorphic: inset 0 -2px 0 rgb(0 0 0 / 0.05), 0 1px 2px rgb(0 0 0 / 0.05);
}

:root {
    --foreground: #171717;
    --card: #fbfbfb;
    --accent: #1717170d;
    --input: color-mix(in srgb, var(--foreground) 18%, transparent);
}

.dark {
    --foreground: #ececec;
    --card: #1a1a1a;
    --accent: #ececec12;
}
```

## Differences from shadcn

| Topic   | shadcn                               | Gantry                                                               |
| ------- | ------------------------------------ | -------------------------------------------------------------------- |
| Sizes   | `sm` 28px, `default` 32px, `lg` 36px | `default` 36px, `md` 40px, `lg` 44px, plus icon sizes, from Untitled |
| Outline | `border-input`                       | Untitled's secondary button with a skeuomorphic shadow               |
| Pressed | `bg-muted`                           | `bg-accent`, or a 6% darken on outline                               |
| Focus   | 3px ring                             | 2px outline with a 2px offset                                        |
| Icons   | 16px                                 | 20px, dimmed, from Untitled                                          |

## Rules

- Do give an icon-only toggle an `aria-label`.
- Do keep the label the same in both states. The fill shows the state.
- Do use Switch for a setting that takes effect at once, and Toggle for a tool or filter.

## Source

`components/ui/toggle.tsx`

```tsx
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const toggleVariants = cva(
    "group/toggle relative inline-flex shrink-0 cursor-pointer items-center justify-center font-medium whitespace-nowrap text-foreground/80 transition-colors duration-100 ease-linear select-none focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 data-pressed:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:text-foreground/40 [&_svg]:transition-colors [&_svg]:duration-100 [&_svg]:ease-linear hover:[&_svg]:text-foreground/55 data-pressed:[&_svg]:text-foreground/55 [&_svg:not([class*='size-'])]:size-5",
    {
        variants: {
            variant: {
                default: "rounded-lg hover:not-data-pressed:bg-accent data-pressed:bg-accent",
                outline:
                    "rounded-lg bg-card shadow-skeuomorphic ring-1 ring-input ring-inset hover:not-data-pressed:bg-[color-mix(in_srgb,var(--card),var(--foreground)_4%)] data-pressed:bg-[color-mix(in_srgb,var(--card),var(--foreground)_6%)]",
            },
            size: {
                default:
                    "h-9 gap-1.5 px-3.5 text-sm has-data-[icon=inline-end]:pe-3 has-data-[icon=inline-start]:ps-3",
                md: "h-10 gap-1.5 px-4 text-sm has-data-[icon=inline-end]:pe-3.5 has-data-[icon=inline-start]:ps-3.5",
                lg: "h-11 gap-2 px-4.5 text-base has-data-[icon=inline-end]:pe-4 has-data-[icon=inline-start]:ps-4",
                icon: "size-9",
                "icon-md": "size-10",
                "icon-lg": "size-11",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    },
);

function Toggle({
    className,
    variant = "default",
    size = "default",
    ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
    return (
        <TogglePrimitive
            data-slot="toggle"
            className={cn(toggleVariants({ variant, size, className }))}
            {...props}
        />
    );
}

export { Toggle, toggleVariants };
```

## Links

- Interactive page: `/components/toggle`
- Base UI Toggle: https://base-ui.com/react/components/toggle
- shadcn Toggle: https://ui.shadcn.com/docs/components/base/toggle
