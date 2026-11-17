---
title: Alert
description: Calls out a message that needs attention. A shadcn-compatible Alert with the Untitled UI look.
base: base
component: true
---

# Alert

Calls out a message that needs attention. Gantry's Alert keeps shadcn's four parts and takes Untitled UI's floating alert: a soft card, a ringed icon and a close action in the corner.

## Quick reference

```tsx
import { InfoCircle } from "@untitledui/icons";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

<Alert>
    <InfoCircle />
    <AlertTitle>A new feature is here</AlertTitle>
    <AlertDescription>Shared workspaces are now on every plan.</AlertDescription>
</Alert>;
```

- Default variant: `default`. `destructive` is the only coloured variant.
- Renders `<div role="alert">`.
- An icon must be a direct child, placed first, to get the rings.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/alert
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/alert.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add class-variance-authority cn @untitledui/icons
```

2. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Save the source in the [Source](#source) section as `components/ui/alert.tsx`.

4. Update the import paths to match your project.

## Usage

### Destructive

```tsx
<Alert variant="destructive">
    <AlertCircle />
    <AlertTitle>Your last payment failed</AlertTitle>
    <AlertDescription>Update your card to keep access.</AlertDescription>
</Alert>
```

### With a dismiss action

`AlertAction` sits in the top-right corner, and the alert reserves space for it.

```tsx
<Alert>
    <InfoCircle />
    <AlertTitle>A new feature is here</AlertTitle>
    <AlertAction>
        <Button variant="ghost" size="icon-xs" aria-label="Dismiss">
            <XClose />
        </Button>
    </AlertAction>
</Alert>
```

### Without an icon

```tsx
<Alert>
    <AlertTitle>Fix 2 fields to continue</AlertTitle>
    <AlertDescription>Company name and billing email are required.</AlertDescription>
</Alert>
```

## API reference

### Alert

Accepts every native `<div>` attribute.

| Prop        | Type                         | Default     | Description                                |
| ----------- | ---------------------------- | ----------- | ------------------------------------------ |
| `variant`   | `"default" \| "destructive"` | `"default"` | Ring and icon colour.                      |
| `className` | `string`                     | none        | Merged last, so its classes win conflicts. |

### AlertTitle, AlertDescription, AlertAction

Each accepts every native `<div>` attribute.

### Attributes

| Attribute                       | Set on      | Effect                            |
| ------------------------------- | ----------- | --------------------------------- |
| `data-slot="alert"`             | Root        | Set automatically.                |
| `data-variant`                  | Root        | Set automatically from `variant`. |
| `data-slot="alert-title"`       | Title       | Set automatically.                |
| `data-slot="alert-description"` | Description | Set automatically.                |
| `data-slot="alert-action"`      | Action      | Set automatically.                |

## Variants

| Variant       | Use for                         | Ring                  | Icon                 |
| ------------- | ------------------------------- | --------------------- | -------------------- |
| `default`     | News, tips and neutral notices. | `ring-border`         | `text-foreground/55` |
| `destructive` | Errors and failures.            | `ring-destructive/30` | `text-destructive`   |

## Sizes

Alert has one size: 16px padding, 12px corners, 14px text and a 20px icon.

## Anatomy

```text
Alert
├── Icon (optional, direct child svg)
├── AlertTitle
├── AlertDescription
└── AlertAction (optional)
```

## States

Alert has no interactive states of its own. Animate its arrival and dismissal from the parent, as the page's dismiss example does with Motion's `AnimatePresence`.

## Required tokens

```css
@theme inline {
    --color-foreground: var(--foreground);
    --color-muted-foreground: var(--muted-foreground);
    --color-card: var(--card);
    --color-border: var(--border);
    --color-destructive: var(--destructive);
}

:root {
    --foreground: #171717;
    --muted-foreground: #171717b0;
    --card: #fbfbfb;
    --border: #1717171f;
    --destructive: oklch(0.577 0.245 27.325);
}

.dark {
    --foreground: #ececec;
    --muted-foreground: #ecececa8;
    --card: #1a1a1a;
    --border: #ececec24;
    --destructive: oklch(0.704 0.191 22.216);
}
```

## Differences from shadcn

| Topic   | shadcn                | Gantry                                    |
| ------- | --------------------- | ----------------------------------------- |
| Surface | Bordered, 8px corners | Inset ring, 12px corners, `shadow-xs`     |
| Padding | 8px by 10px           | 16px                                      |
| Icon    | Plain 16px            | 20px with Untitled's two concentric rings |
| Action  | Fixed right padding   | Reserves 48px only when an action exists  |
| Icons   | `lucide-react`        | `@untitledui/icons`                       |

## Rules

- Do put the icon first, as a direct child of `Alert`.
- Do give an icon-only dismiss button an `aria-label`.
- Do not use `destructive` for anything but errors and failures.
- Do not add other coloured variants. The theme is monochrome.
- Do not import icons from `lucide-react`.

## Source

`components/ui/alert.tsx`

```tsx
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps } from "react";

const alertVariants = cva(
    "group/alert relative grid w-full gap-1 rounded-xl bg-card p-4 text-start text-sm shadow-xs ring-1 ring-inset has-data-[slot=alert-action]:pe-12 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-4 [&>svg]:row-span-2 [&>svg]:mt-px [&>svg]:size-5 [&>svg]:rounded-full [&>svg]:shadow-[0_0_0_2px_var(--card),0_0_0_4px_color-mix(in_srgb,currentColor_30%,transparent),0_0_0_7px_var(--card),0_0_0_9px_color-mix(in_srgb,currentColor_10%,transparent)]",
    {
        variants: {
            variant: {
                default: "ring-border [&>svg]:text-foreground/55",
                destructive: "ring-destructive/30 [&>svg]:text-destructive",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    },
);

function Alert({
    className,
    variant = "default",
    ...props
}: ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
    return (
        <div
            data-slot="alert"
            data-variant={variant}
            role="alert"
            className={cn(alertVariants({ variant }), className)}
            {...props}
        />
    );
}

function AlertTitle({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="alert-title"
            className={cn(
                "font-medium text-foreground/80 group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground",
                className,
            )}
            {...props}
        />
    );
}

function AlertDescription({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="alert-description"
            className={cn(
                "text-muted-foreground group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
                className,
            )}
            {...props}
        />
    );
}

function AlertAction({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="alert-action"
            className={cn("absolute end-2 top-2", className)}
            {...props}
        />
    );
}

export { Alert, AlertTitle, AlertDescription, AlertAction };
```

## Links

- Interactive page: `/components/alert`
- Untitled UI alerts: https://www.untitledui.com/react/components/alerts
- shadcn Alert: https://ui.shadcn.com/docs/components/base/alert
