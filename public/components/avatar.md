---
title: Avatar
description: Shows a person as an image, initials or an icon. A shadcn-compatible Avatar with the Untitled UI look.
base: base
component: true
---

# Avatar

Shows a person as an image, initials or an icon. Gantry's Avatar keeps shadcn's six part exports, built on Base UI, and applies Untitled UI's sizes, hairline edge and image highlight in a monochrome theme.

## Quick reference

```tsx
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

<Avatar size="lg">
    <AvatarImage src="/olivia.jpg" alt="Olivia Rhye" />
    <AvatarFallback>OR</AvatarFallback>
</Avatar>;
```

- Default size: `default`, which is 24px. shadcn's default is 32px, which is `size="md"` here.
- `AvatarImage` renders only after the image loads. `AvatarFallback` shows until then and on failure.
- Icons come from `@untitledui/icons`. Do not use `lucide-react`.
- Always pass `alt` to `AvatarImage`.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/avatar
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/avatar.json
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

3. Save the source in the [Source](#source) section as `components/ui/avatar.tsx`.

4. Update the import paths to match your project.

## Usage

### Sizes

```tsx
<Avatar><AvatarFallback>OR</AvatarFallback></Avatar>
<Avatar size="md"><AvatarFallback>OR</AvatarFallback></Avatar>
<Avatar size="lg"><AvatarFallback>OR</AvatarFallback></Avatar>
```

### With an icon

```tsx
import { User01 } from "@untitledui/icons";

<Avatar size="md">
    <AvatarFallback>
        <User01 />
    </AvatarFallback>
</Avatar>;
```

### With a badge

`AvatarBadge` sits at the bottom right. An icon inside it shows at `md` and `lg` and hides at `default`.

```tsx
<Avatar size="lg">
    <AvatarImage src="/olivia.jpg" alt="Olivia Rhye" />
    <AvatarFallback>OR</AvatarFallback>
    <AvatarBadge />
</Avatar>
```

### Group

`AvatarGroupCount` takes its size from the avatars in the group.

```tsx
<AvatarGroup>
    <Avatar size="md">
        <AvatarFallback>OR</AvatarFallback>
    </Avatar>
    <Avatar size="md">
        <AvatarFallback>LS</AvatarFallback>
    </Avatar>
    <AvatarGroupCount>+5</AvatarGroupCount>
</AvatarGroup>
```

## API reference

### Avatar

Accepts every prop of Base UI's `Avatar.Root`.

| Prop        | Type                                                  | Default     | Description                                |
| ----------- | ----------------------------------------------------- | ----------- | ------------------------------------------ |
| `size`      | `"default" \| "md" \| "lg" \| "xl" \| "2xl" \| "3xl"` | `"default"` | Diameter, text and icon size.              |
| `className` | `string`                                              | none        | Merged last, so its classes win conflicts. |
| `render`    | `ReactElement \| function`                            | none        | Replaces the rendered element.             |

### AvatarImage

Accepts every prop of Base UI's `Avatar.Image` and the native `<img>` attributes.

| Prop                    | Type                                                           | Default | Description                           |
| ----------------------- | -------------------------------------------------------------- | ------- | ------------------------------------- |
| `src`                   | `string`                                                       | none    | Image URL.                            |
| `alt`                   | `string`                                                       | none    | Text alternative.                     |
| `onLoadingStatusChange` | `(status: "idle" \| "loading" \| "loaded" \| "error") => void` | none    | Called when the load status changes.  |
| `keepMounted`           | `boolean`                                                      | `false` | Loads in place instead of preloading. |

### AvatarFallback

Accepts every prop of Base UI's `Avatar.Fallback`.

| Prop    | Type     | Default | Description                          |
| ------- | -------- | ------- | ------------------------------------ |
| `delay` | `number` | `0`     | Milliseconds to wait before showing. |

### AvatarBadge, AvatarGroup, AvatarGroupCount

`AvatarBadge` accepts every `<span>` attribute. `AvatarGroup` and `AvatarGroupCount` accept every `<div>` attribute.

### avatarVariants

```ts
avatarVariants(options?: {
    size?: "default" | "md" | "lg" | "xl" | "2xl" | "3xl";
    className?: string;
}): string;
```

Returns the class string for the root.

### Attributes

| Attribute                        | Set on   | Effect                                                  |
| -------------------------------- | -------- | ------------------------------------------------------- |
| `data-slot="avatar"`             | Root     | Set automatically. Groups use it to add the ring.       |
| `data-slot="avatar-image"`       | Image    | Set automatically. Its presence turns on the highlight. |
| `data-slot="avatar-fallback"`    | Fallback | Set automatically.                                      |
| `data-slot="avatar-badge"`       | Badge    | Set automatically.                                      |
| `data-slot="avatar-group"`       | Group    | Set automatically.                                      |
| `data-slot="avatar-group-count"` | Count    | Set automatically.                                      |
| `data-size`                      | Root     | Set automatically from `size`.                          |

## Variants

Avatar has no variants.

## Sizes

| Size      | Diameter | Fallback text | Icon | Badge |
| --------- | -------- | ------------- | ---- | ----- |
| `default` | 24px     | 12px          | 16px | 6px   |
| `md`      | 32px     | 14px          | 20px | 8px   |
| `lg`      | 40px     | 16px          | 24px | 10px  |
| `xl`      | 48px     | 18px          | 28px | 12px  |
| `2xl`     | 56px     | 20px          | 32px | 14px  |
| `3xl`     | 64px     | 24px          | 32px | 16px  |

These are Untitled's `xs` to `2xl`, each renamed one step up. The glass highlight shows on images from `md`, and a badge icon shows from `md`.

## Anatomy

| Part      | Value                                                   | Purpose                                  |
| --------- | ------------------------------------------------------- | ---------------------------------------- |
| Edge      | 0.5px `outline-foreground/16` inset, on `after`         | Hairline over any image.                 |
| Highlight | 1px `border-white/32` with a vertical mask, on `before` | Glass edge at `md` and `lg`, image only. |
| Fallback  | 5% foreground over card, `font-medium`                  | Opaque, so group overlaps stay solid.    |
| Badge     | `bg-primary`, 1.5px `ring-card` and a glass gradient    | Status at the bottom right.              |
| Group     | `-space-x-2`, 1.5px `ring-card` on each avatar          | Overlap with a cut-out edge.             |

## States

Avatar is not interactive and has no hover, focus or disabled state.

| State         | Treatment                 |
| ------------- | ------------------------- |
| Image loaded  | `AvatarImage` renders.    |
| Image missing | `AvatarFallback` renders. |

## Required tokens

Avatar reads these CSS variables. The values are Gantry's theme.

```css
@theme inline {
    --color-primary: var(--primary);
    --color-primary-foreground: var(--primary-foreground);
    --color-card: var(--card);
    --color-foreground: var(--foreground);
    --color-muted-foreground: var(--muted-foreground);
}

:root {
    --background: #f5f5f5;
    --foreground: #171717;
    --card: #fbfbfb;
    --muted-foreground: #171717b0;
    --primary: var(--foreground);
    --primary-foreground: var(--background);
}

.dark {
    --background: #111111;
    --foreground: #ececec;
    --card: #1a1a1a;
    --muted-foreground: #ecececa8;
}
```

## Differences from shadcn

| Topic      | shadcn                         | Gantry                                       |
| ---------- | ------------------------------ | -------------------------------------------- |
| Sizes      | `sm` 24, `default` 32, `lg` 40 | `default` 24 up to `3xl` 64, from Untitled   |
| Edge       | 1px border with blend mode     | 0.5px inset outline                          |
| Highlight  | None                           | Masked white edge on images at `md` and `lg` |
| Badge ring | 2px `ring-background`          | 1.5px `ring-card`                            |
| Group ring | 2px `ring-background`          | 1.5px `ring-card`                            |
| Icons      | `lucide-react`                 | `@untitledui/icons`                          |
| Exports    | Six parts                      | Adds `avatarVariants`                        |

## Rules

- Do always render `AvatarFallback` beside `AvatarImage`.
- Do use one size across a group.
- Do not pass `size="sm"`. It does not exist.
- Do not import icons from `lucide-react`.
- Do not use `AvatarBadge` to carry a color. The theme is monochrome.

## Source

`components/ui/avatar.tsx`

```tsx
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps } from "react";

// Untitled UI's glass finish for status dots.
const badgeGloss =
    "radial-gradient(43.75% 43.75% at 50% 28.75%, rgb(255 255 255 / 0.05) 0%, rgb(255 255 255 / 0) 100%), radial-gradient(50% 50% at 50% 50%, rgb(255 255 255 / 0) 74.66%, rgb(255 255 255 / 0.18) 100%), radial-gradient(75% 75% at 50% 0%, rgb(255 255 255 / 0) 0%, rgb(255 255 255 / 0) 50%, rgb(255 255 255 / 0.08) 99%, rgb(255 255 255 / 0) 100%)";

const avatarVariants = cva(
    "group/avatar relative inline-flex shrink-0 rounded-full select-none before:pointer-events-none before:absolute before:inset-0 before:hidden before:rounded-full before:border before:border-white/32 before:mask-[linear-gradient(to_bottom,black_0%,transparent_25%,transparent_75%,black_100%)] after:pointer-events-none after:absolute after:inset-0 after:rounded-full after:outline-[0.5px] after:-outline-offset-[0.5px] after:outline-foreground/16",
    {
        variants: {
            size: {
                default: "size-6",
                md: "size-8 has-data-[slot=avatar-image]:before:block",
                lg: "size-10 has-data-[slot=avatar-image]:before:block",
                xl: "size-12 has-data-[slot=avatar-image]:before:block",
                "2xl": "size-14 has-data-[slot=avatar-image]:before:block",
                "3xl": "size-16 has-data-[slot=avatar-image]:before:block",
            },
        },
        defaultVariants: {
            size: "default",
        },
    },
);

function Avatar({
    className,
    size = "default",
    ...props
}: AvatarPrimitive.Root.Props & VariantProps<typeof avatarVariants>) {
    return (
        <AvatarPrimitive.Root
            data-slot="avatar"
            data-size={size}
            className={cn(avatarVariants({ size, className }))}
            {...props}
        />
    );
}

function AvatarImage({ className, ...props }: AvatarPrimitive.Image.Props) {
    return (
        <AvatarPrimitive.Image
            data-slot="avatar-image"
            className={cn("aspect-square size-full rounded-full object-cover", className)}
            {...props}
        />
    );
}

function AvatarFallback({ className, ...props }: AvatarPrimitive.Fallback.Props) {
    return (
        <AvatarPrimitive.Fallback
            data-slot="avatar-fallback"
            className={cn(
                "flex size-full items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--card),var(--foreground)_5%)] text-xs font-medium text-muted-foreground group-data-[size=2xl]/avatar:text-xl group-data-[size=3xl]/avatar:text-2xl group-data-[size=lg]/avatar:text-base group-data-[size=md]/avatar:text-sm group-data-[size=xl]/avatar:text-lg [&>svg]:size-4 [&>svg]:text-foreground/40 group-data-[size=2xl]/avatar:[&>svg]:size-8 group-data-[size=3xl]/avatar:[&>svg]:size-8 group-data-[size=lg]/avatar:[&>svg]:size-6 group-data-[size=md]/avatar:[&>svg]:size-5 group-data-[size=xl]/avatar:[&>svg]:size-7",
                className,
            )}
            {...props}
        />
    );
}

function AvatarBadge({ className, style, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="avatar-badge"
            className={cn(
                "absolute right-0 bottom-0 z-10 inline-flex size-1.5 items-center justify-center rounded-full bg-primary text-primary-foreground ring-[1.5px] ring-card select-none group-data-[size=2xl]/avatar:size-3.5 group-data-[size=3xl]/avatar:size-4 group-data-[size=lg]/avatar:size-2.5 group-data-[size=md]/avatar:size-2 group-data-[size=xl]/avatar:size-3 [&>svg]:size-3/4 group-data-[size=default]/avatar:[&>svg]:hidden",
                className,
            )}
            style={{ backgroundImage: badgeGloss, ...style }}
            {...props}
        />
    );
}

function AvatarGroup({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="avatar-group"
            className={cn(
                "group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-[1.5px] *:data-[slot=avatar]:ring-card",
                className,
            )}
            {...props}
        />
    );
}

function AvatarGroupCount({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="avatar-group-count"
            className={cn(
                "relative flex size-6 shrink-0 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--card),var(--foreground)_5%)] text-xs font-medium text-muted-foreground ring-[1.5px] ring-card group-has-data-[size=2xl]/avatar-group:size-14 group-has-data-[size=2xl]/avatar-group:text-xl group-has-data-[size=3xl]/avatar-group:size-16 group-has-data-[size=3xl]/avatar-group:text-2xl group-has-data-[size=lg]/avatar-group:size-10 group-has-data-[size=lg]/avatar-group:text-base group-has-data-[size=md]/avatar-group:size-8 group-has-data-[size=md]/avatar-group:text-sm group-has-data-[size=xl]/avatar-group:size-12 group-has-data-[size=xl]/avatar-group:text-lg [&>svg]:size-4 group-has-data-[size=lg]/avatar-group:[&>svg]:size-6 group-has-data-[size=md]/avatar-group:[&>svg]:size-5",
                className,
            )}
            {...props}
        />
    );
}

export {
    Avatar,
    AvatarImage,
    AvatarFallback,
    AvatarGroup,
    AvatarGroupCount,
    AvatarBadge,
    avatarVariants,
};
```

## Links

- Interactive page: `/components/avatar`
- Base UI Avatar: https://base-ui.com/react/components/avatar
- shadcn Avatar: https://ui.shadcn.com/docs/components/base/avatar
