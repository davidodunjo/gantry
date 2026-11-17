---
title: Tabs
description: Switches between views of related content. A shadcn-compatible Tabs with the Untitled UI look.
base: base
component: true
---

# Tabs

Switches between views of related content. Gantry's Tabs keeps shadcn's four exports, built on Base UI, and applies Untitled UI's bordered button tabs and underline tabs in a monochrome theme. The active pill or underline slides between tabs on a Motion spring.

## Quick reference

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

<Tabs defaultValue="details">
    <TabsList>
        <TabsTrigger value="details">My details</TabsTrigger>
        <TabsTrigger value="profile">Profile</TabsTrigger>
    </TabsList>
    <TabsContent value="details">Details</TabsContent>
    <TabsContent value="profile">Profile</TabsContent>
</Tabs>;
```

- `variant` and `size` go on `TabsList`. `orientation` goes on `Tabs`.
- `TabsList` renders its own sliding indicator after the triggers.
- Arrow keys move focus. Enter or Space activates, as Untitled's manual activation does.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/tabs
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/tabs.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add @base-ui/react class-variance-authority cn motion
```

2. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Save the source in the [Source](#source) section as `components/ui/tabs.tsx`.

4. Update the import paths to match your project.

## Usage

### Line

```tsx
<TabsList variant="line">
    <TabsTrigger value="details">My details</TabsTrigger>
    <TabsTrigger value="profile">Profile</TabsTrigger>
</TabsList>
```

### Vertical

```tsx
<Tabs defaultValue="details" orientation="vertical">
    <TabsList>
        <TabsTrigger value="details">My details</TabsTrigger>
        <TabsTrigger value="profile">Profile</TabsTrigger>
    </TabsList>
</Tabs>
```

### Badge

A Badge inside a trigger is pulled in by 1px top and bottom, so the tab keeps its height.

```tsx
<TabsTrigger value="notifications">
    Notifications
    <Badge variant="outline" shape="square">
        2
    </Badge>
</TabsTrigger>
```

### Icon

```tsx
import { User01 } from "@untitledui/icons";

<TabsTrigger value="profile">
    <User01 />
    Profile
</TabsTrigger>;
```

### Activate on focus

```tsx
<TabsList activateOnFocus>...</TabsList>
```

## API reference

### Tabs

Accepts every prop of Base UI's `Tabs.Root`.

| Prop            | Type                         | Default        | Description                                |
| --------------- | ---------------------------- | -------------- | ------------------------------------------ |
| `value`         | `any`                        | none           | Controlled active tab.                     |
| `defaultValue`  | `any`                        | `0`            | Initial active tab.                        |
| `onValueChange` | `(value, details) => void`   | none           | Called when the active tab changes.        |
| `orientation`   | `"horizontal" \| "vertical"` | `"horizontal"` | Direction of the list and arrow keys.      |
| `className`     | `string`                     | none           | Merged last, so its classes win conflicts. |

### TabsList

Accepts every prop of Base UI's `Tabs.List`.

| Prop              | Type                  | Default     | Description                               |
| ----------------- | --------------------- | ----------- | ----------------------------------------- |
| `variant`         | `"default" \| "line"` | `"default"` | Pill in a tray, or an underline.          |
| `size`            | `"default" \| "md"`   | `"default"` | Untitled's `sm` and `md`.                 |
| `activateOnFocus` | `boolean`             | `false`     | Activates a tab as soon as it gets focus. |
| `loopFocus`       | `boolean`             | `true`      | Wraps arrow-key focus at the ends.        |

### TabsTrigger

Accepts every prop of Base UI's `Tabs.Tab`.

| Prop       | Type      | Default  | Description                    |
| ---------- | --------- | -------- | ------------------------------ |
| `value`    | `any`     | required | Matches a `TabsContent` value. |
| `disabled` | `boolean` | `false`  | Dims the tab and skips it.     |

### TabsContent

Accepts every prop of Base UI's `Tabs.Panel`. `value` matches a trigger. `keepMounted` keeps hidden panels in the DOM.

### Attributes

| Attribute                    | Set on     | Effect                                |
| ---------------------------- | ---------- | ------------------------------------- |
| `data-slot="tabs"`           | Root       | Set automatically.                    |
| `data-slot="tabs-list"`      | List       | Set automatically.                    |
| `data-slot="tabs-indicator"` | Indicator  | Set automatically.                    |
| `data-slot="tabs-trigger"`   | Trigger    | Set automatically.                    |
| `data-slot="tabs-content"`   | Panel      | Set automatically.                    |
| `data-variant`, `data-size`  | List       | Style the triggers through the group. |
| `data-active`                | Trigger    | Present on the active tab.            |
| `data-orientation`           | Every part | `horizontal` or `vertical`.           |

## Variants

| Variant   | Look                                                                                                | Untitled type       |
| --------- | --------------------------------------------------------------------------------------------------- | ------------------- |
| `default` | `bg-secondary` tray with an inset ring. The active tab is a `bg-card` pill with `shadow-sm`.        | `button-border`     |
| `line`    | 1px baseline under the list, 2px `bg-primary` underline. Vertical lists get a 2px bar at the start. | `underline`, `line` |

## Sizes

| Size      | Tab height | Text | Tray padding | Tray radius |
| --------- | ---------- | ---- | ------------ | ----------- |
| `default` | 36px       | 14px | 4px          | 10px        |
| `md`      | 44px       | 16px | 6px          | 12px        |

Line tabs drop the tray and use 10px of bottom padding.

## Anatomy

| Part      | Value                                                       | Purpose                    |
| --------- | ----------------------------------------------------------- | -------------------------- |
| List      | `relative isolate inline-flex`, `gap-1`                     | Holds triggers.            |
| Indicator | `absolute -z-10`, Motion `x`, `y`, `width`, `height`        | Marks the active tab.      |
| Trigger   | `px-3 py-2`, `text-sm font-medium`, `text-muted-foreground` | One tab.                   |
| Icon      | 16px, `text-foreground/40`, `/55` on hover and when active  | Leading glyph.             |
| Panel     | `text-sm`, outline on keyboard focus                        | Content of the active tab. |

## States

| State    | Treatment                                                                                  |
| -------- | ------------------------------------------------------------------------------------------ |
| Hover    | Text to `text-foreground/80`, 100ms linear.                                                |
| Active   | Text to `text-foreground/80`. The indicator slides on a 400ms spring with a slight bounce. |
| Focus    | 2px `outline-ring` outline, inset 2px.                                                     |
| Disabled | 50% opacity, pointer events off.                                                           |

## Required tokens

Tabs reads these CSS variables. The values are Gantry's theme.

```css
@theme inline {
    --color-primary: var(--primary);
    --color-card: var(--card);
    --color-secondary: var(--secondary);
    --color-border: var(--border);
    --color-ring: var(--ring);
    --color-foreground: var(--foreground);
    --color-muted-foreground: var(--muted-foreground);
}

:root {
    --foreground: #171717;
    --card: #fbfbfb;
    --muted-foreground: #171717b0;
    --border: #1717171f;
    --wash: #1717170d;
    --primary: var(--foreground);
    --secondary: var(--wash);
    --ring: var(--muted-foreground);
}

.dark {
    --foreground: #ececec;
    --card: #1a1a1a;
    --muted-foreground: #ecececa8;
    --border: #ececec24;
    --wash: #ececec12;
}
```

## Differences from shadcn

| Topic     | shadcn                            | Gantry                                                 |
| --------- | --------------------------------- | ------------------------------------------------------ |
| Indicator | Each trigger paints its own state | One indicator slides on a Motion spring                |
| Tray      | `bg-muted`, 32px tall             | `bg-secondary` with an inset ring, 44px, from Untitled |
| Trigger   | `font-medium`, `px-1.5 py-0.5`    | `px-3 py-2`, from Untitled                             |
| Line      | Underline only on the active tab  | Underline slides over a 1px baseline, from Untitled    |
| Sizes     | None                              | `default` and `md` on `TabsList`, from Untitled        |
| Focus     | 3px ring                          | 2px outline, inset                                     |
| Panel     | `outline-none`                    | Visible outline on keyboard focus                      |

## Rules

- Do give every trigger a `value` that matches a panel.
- Do keep tab labels short and in sentence case.
- Do use Tabs to switch views, not to submit or navigate.
- Do not put more tabs in a list than fit on one line.

## Source

`components/ui/tabs.tsx`

```tsx
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { type HTMLMotionProps, motion } from "motion/react";

const indicatorTransition = { type: "spring", bounce: 0.15, duration: 0.4 } as const;

function Tabs({ className, orientation = "horizontal", ...props }: TabsPrimitive.Root.Props) {
    return (
        <TabsPrimitive.Root
            data-slot="tabs"
            data-orientation={orientation}
            orientation={orientation}
            className={cn("group/tabs flex gap-4 data-horizontal:flex-col", className)}
            {...props}
        />
    );
}

const tabsListVariants = cva(
    "group/tabs-list relative isolate inline-flex w-fit items-center text-muted-foreground group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col group-data-vertical/tabs:items-stretch",
    {
        variants: {
            variant: {
                default: "gap-1 bg-secondary ring-1 ring-border ring-inset",
                line: "group-data-horizontal/tabs:gap-3 group-data-vertical/tabs:gap-2 group-data-horizontal/tabs:before:absolute group-data-horizontal/tabs:before:inset-x-0 group-data-horizontal/tabs:before:bottom-0 group-data-horizontal/tabs:before:h-px group-data-horizontal/tabs:before:bg-border",
            },
            size: {
                default: "",
                md: "",
            },
        },
        compoundVariants: [
            { variant: "default", size: "default", className: "rounded-[10px] p-1" },
            { variant: "default", size: "md", className: "rounded-xl p-1.5" },
        ],
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    },
);

const tabsIndicatorVariants = cva("absolute top-0 left-0 -z-10", {
    variants: {
        variant: {
            default:
                "rounded-md bg-card shadow-sm ring-1 ring-border ring-inset group-data-[size=md]/tabs-list:rounded-lg",
            line: "bg-primary",
        },
    },
});

function TabsList({
    className,
    variant = "default",
    size = "default",
    children,
    ...props
}: TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants>) {
    return (
        <TabsPrimitive.List
            data-slot="tabs-list"
            data-variant={variant}
            data-size={size}
            className={cn(tabsListVariants({ variant, size }), className)}
            {...props}
        >
            {children}
            <TabsPrimitive.Indicator
                data-slot="tabs-indicator"
                className={tabsIndicatorVariants({ variant })}
                render={({ style: _style, ...indicatorProps }, state) => {
                    const position = state.activeTabPosition;
                    const tabSize = state.activeTabSize;
                    if (!position || !tabSize) {
                        return <span {...indicatorProps} hidden />;
                    }
                    const vertical = state.orientation === "vertical";
                    const animate =
                        variant === "line"
                            ? vertical
                                ? { x: 0, y: position.top, width: 2, height: tabSize.height }
                                : {
                                      x: position.left,
                                      y: position.top + tabSize.height - 2,
                                      width: tabSize.width,
                                      height: 2,
                                  }
                            : {
                                  x: position.left,
                                  y: position.top,
                                  width: tabSize.width,
                                  height: tabSize.height,
                              };
                    return (
                        <motion.span
                            {...(indicatorProps as HTMLMotionProps<"span">)}
                            initial={false}
                            animate={animate}
                            transition={indicatorTransition}
                        />
                    );
                }}
            />
        </TabsPrimitive.List>
    );
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
    return (
        <TabsPrimitive.Tab
            data-slot="tabs-trigger"
            className={cn(
                "inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-100 ease-linear group-data-vertical/tabs:justify-start hover:text-foreground/80 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 data-active:text-foreground/80 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:text-foreground/40 [&_svg]:transition-colors [&_svg]:duration-100 [&_svg]:ease-linear hover:[&_svg]:text-foreground/55 data-active:[&_svg]:text-foreground/55 [&_svg:not([class*='size-'])]:size-4 [&>[data-slot=badge]]:-my-px",
                "group-data-[size=md]/tabs-list:gap-2 group-data-[size=md]/tabs-list:py-2.5 group-data-[size=md]/tabs-list:text-base group-data-[size=md]/tabs-list:[&_svg:not([class*='size-'])]:size-5",
                "group-data-[variant=line]/tabs-list:rounded-none group-data-horizontal/tabs:group-data-[variant=line]/tabs-list:px-1 group-data-horizontal/tabs:group-data-[variant=line]/tabs-list:pt-0 group-data-horizontal/tabs:group-data-[variant=line]/tabs-list:pb-2.5 group-data-vertical/tabs:group-data-[variant=line]/tabs-list:py-0.5 group-data-vertical/tabs:group-data-[variant=line]/tabs-list:ps-3 group-data-vertical/tabs:group-data-[variant=line]/tabs-list:pe-3",
                className,
            )}
            {...props}
        />
    );
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
    return (
        <TabsPrimitive.Panel
            data-slot="tabs-content"
            className={cn(
                "flex-1 rounded-sm text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                className,
            )}
            {...props}
        />
    );
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants };
```

## Links

- Interactive page: `/components/tabs`
- Base UI Tabs: https://base-ui.com/react/components/tabs
- shadcn Tabs: https://ui.shadcn.com/docs/components/base/tabs
