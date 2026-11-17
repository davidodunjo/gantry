---
title: Trace
description: Lists the steps an agent took, one line each. A shadcn-compatible Trace with the Untitled UI look.
base: base
component: true
---

# Trace

Lists the steps an agent took, one line each. Gantry's Trace keeps shadcn's eight parts, sets each step in Marker's type, and opens details with Collapsible's Motion height panel.

## Quick reference

```tsx
import { CheckCircle, SearchMd } from "@untitledui/icons";
import {
    Trace,
    TraceCollapsible,
    TraceCollapsibleContent,
    TraceCollapsibleTrigger,
    TraceDescription,
    TraceIcon,
    TraceLine,
    TraceTitle,
} from "@/components/ui/trace";

<Trace>
    <TraceLine>
        <TraceIcon>
            <CheckCircle />
        </TraceIcon>
        <TraceTitle>Read handover.md</TraceTitle>
        <TraceDescription>0.4s</TraceDescription>
    </TraceLine>
    <TraceCollapsible>
        <TraceCollapsibleTrigger>
            <TraceLine>
                <TraceIcon>
                    <SearchMd />
                </TraceIcon>
                <TraceTitle>Searched 12 files</TraceTitle>
            </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>Found Button, Card and Dialog.</TraceCollapsibleContent>
    </TraceCollapsible>
</Trace>;
```

- Each line is 14px `font-medium` muted text with a 16px icon, as Marker.
- `status="running"` shimmers the title, `error` turns the line red, and `pending` dims it to 50%.
- Collapsibles start closed. The chevron turns and the panel opens with Motion.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/trace
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/trace.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add @base-ui/react cn motion @untitledui/icons
```

2. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Add Gantry's Collapsible, which the collapsible parts render.

4. Save the source in the [Source](#source) section as `components/ui/trace.tsx`.

5. Update the import paths to match your project.

## API reference

### TraceLine

Accepts every native `<span>` attribute.

| Prop     | Type                                | Default | Description          |
| -------- | ----------------------------------- | ------- | -------------------- |
| `status` | `"running" \| "error" \| "pending"` | none    | The step's progress. |

### TraceCollapsible

Gantry's Collapsible. Pass `open` with `onOpenChange` to control it, or neither.

### TraceCollapsibleTrigger

Gantry's Collapsible trigger, with a chevron after its children that turns 90° when open.

### TraceCollapsibleContent

Gantry's Collapsible content, indented under the trigger with a hairline on its start edge.

### Trace, TraceIcon, TraceTitle, TraceDescription

Each accepts its native element's attributes. `TraceIcon` is `aria-hidden`.

### Attributes

| Attribute                               | Set on  | Effect                           |
| --------------------------------------- | ------- | -------------------------------- |
| `data-slot="trace"`                     | Root    | Set automatically.               |
| `data-slot="trace-line"`, `data-status` | Line    | Set automatically from `status`. |
| `data-slot="trace-collapsible-trigger"` | Trigger | Set automatically.               |

## Variants

Trace has no variants. Line status carries the state.

## Sizes

Trace has one size: 14px lines on a 20px line height, 8px between lines and between icon and title, 16px icons, and details indented 16px past a hairline.

## Anatomy

```text
Trace
├── TraceLine
│   ├── TraceIcon
│   ├── TraceTitle
│   └── TraceDescription (optional)
└── TraceCollapsible
    ├── TraceCollapsibleTrigger
    │   └── TraceLine
    └── TraceCollapsibleContent
```

## States

| State     | Look                                                        |
| --------- | ----------------------------------------------------------- |
| `running` | Title shimmers, unless reduced motion is on.                |
| `error`   | Line, icon and description in `text-destructive`.           |
| `pending` | Line at 50% opacity.                                        |
| Hover     | A line in a button or link turns `text-foreground`.         |
| Open      | Chevron turns 90° and the panel grows with a Motion spring. |
| Focus     | 2px `outline-ring`, offset 2px.                             |

## Required tokens

```css
@theme inline {
    --color-background: var(--background);
    --color-foreground: var(--foreground);
    --color-muted-foreground: var(--muted-foreground);
    --color-card: var(--card);
    --color-card-foreground: var(--card-foreground);
    --color-primary: var(--primary);
    --color-primary-foreground: var(--primary-foreground);
    --color-secondary: var(--secondary);
    --color-accent: var(--accent);
    --color-border: var(--border);
    --color-input: var(--input);
    --color-ring: var(--ring);
    --color-destructive: var(--destructive);
    --shadow-skeuomorphic: inset 0 -2px 0 rgb(0 0 0 / 0.05), 0 1px 2px rgb(0 0 0 / 0.05);
}

:root {
    --background: #f5f5f5;
    --foreground: #171717;
    --muted-foreground: #171717b0;
    --card: #fbfbfb;
    --card-foreground: var(--foreground);
    --primary: var(--foreground);
    --primary-foreground: var(--background);
    --secondary: #1717170d;
    --accent: #1717170d;
    --border: #1717171f;
    --input: color-mix(in srgb, var(--foreground) 18%, transparent);
    --ring: var(--muted-foreground);
    --destructive: oklch(0.577 0.245 27.325);
}

.dark {
    --background: #111111;
    --foreground: #ececec;
    --muted-foreground: #ecececa8;
    --card: #1a1a1a;
    --secondary: #ececec12;
    --accent: #ececec12;
    --border: #ececec24;
    --destructive: oklch(0.704 0.191 22.216);
}
```

## Differences from shadcn

| Topic   | shadcn                | Gantry                                   |
| ------- | --------------------- | ---------------------------------------- |
| Type    | 14px regular          | 14px medium, as Marker                   |
| Chevron | CSS rotation          | Motion spring, mirrored in right-to-left |
| Panel   | CSS height transition | Collapsible's Motion height panel        |
| Icons   | `lucide-react`        | `@untitledui/icons`                      |

## Rules

- Do keep each title to a few words in the past tense, or the present for running steps.
- Do put details in a collapsible rather than a long title.
- Do not nest a trace inside a trace.

## Source

`components/ui/trace.tsx`

```tsx
import { ChevronRight } from "@untitledui/icons";
import { cn } from "cn";
import { motion, useReducedMotion } from "motion/react";
import type { ComponentProps } from "react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

const chevronTransition = { type: "spring", bounce: 0, duration: 0.3 } as const;

function Trace({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="trace"
            className={cn(
                "flex w-full min-w-0 flex-col gap-2 *:has-[>[data-slot=trace-line]]:flex *:has-[>[data-slot=trace-line]]:w-fit *:has-[>[data-slot=trace-line]]:max-w-full *:has-[>[data-slot=trace-line]]:min-w-0 *:has-[>[data-slot=trace-line]]:rounded-md *:has-[>[data-slot=trace-line]]:text-start *:has-[>[data-slot=trace-line]]:focus-visible:outline-2 *:has-[>[data-slot=trace-line]]:focus-visible:outline-offset-2 *:has-[>[data-slot=trace-line]]:focus-visible:outline-ring",
                className,
            )}
            {...props}
        />
    );
}

function TraceLine({
    className,
    status,
    ...props
}: ComponentProps<"span"> & { status?: "running" | "error" | "pending" }) {
    return (
        <span
            data-slot="trace-line"
            data-status={status}
            className={cn(
                "flex w-fit max-w-full min-w-0 items-center gap-2 text-sm leading-5 font-medium text-muted-foreground transition-colors duration-100 ease-linear in-[a,button]:cursor-pointer in-[a:hover,button:hover]:text-foreground data-[status=error]:text-destructive data-[status=error]:in-[a:hover,button:hover]:text-destructive data-[status=pending]:opacity-50 data-[status=running]:*:data-[slot=trace-title]:shimmer",
                className,
            )}
            {...props}
        />
    );
}

function TraceIcon({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="trace-icon"
            aria-hidden="true"
            className={cn(
                "flex size-4 shrink-0 items-center justify-center text-foreground/40 in-data-[status=error]:text-destructive *:data-[slot=spinner]:size-4 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [[data-slot=trace-title]~&]:-ms-1",
                className,
            )}
            {...props}
        />
    );
}

function TraceTitle({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="trace-title"
            className={cn("min-w-0 truncate motion-reduce:shimmer-none", className)}
            {...props}
        />
    );
}

function TraceDescription({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="trace-description"
            className={cn(
                "shrink-0 font-normal text-foreground/40 tabular-nums in-data-[status=error]:text-destructive/70",
                className,
            )}
            {...props}
        />
    );
}

function TraceCollapsible({
    className,
    ...props
}: Omit<ComponentProps<typeof Collapsible>, "open"> &
    (
        | { open?: undefined }
        | {
              open: boolean;
              onOpenChange: NonNullable<ComponentProps<typeof Collapsible>["onOpenChange"]>;
          }
    )) {
    return (
        <Collapsible
            data-slot="trace-collapsible"
            className={cn("flex w-full min-w-0 flex-col", className)}
            {...props}
        />
    );
}

function TraceCollapsibleTrigger({
    className,
    children,
    ...props
}: ComponentProps<typeof CollapsibleTrigger>) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <CollapsibleTrigger
            data-slot="trace-collapsible-trigger"
            className={cn(
                "group/trace-collapsible-trigger flex w-fit max-w-full min-w-0 cursor-pointer items-center gap-1 rounded-md text-start text-muted-foreground transition-colors duration-100 ease-linear hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring has-[[data-status=error]]:text-destructive",
                className,
            )}
            {...props}
            render={(triggerProps, state) => (
                <button type="button" {...triggerProps}>
                    {triggerProps.children}
                    <TraceIcon className="transition-colors duration-100 ease-linear group-hover/trace-collapsible-trigger:text-foreground/55 rtl:-scale-x-100">
                        <motion.span
                            className="flex"
                            initial={false}
                            animate={{ rotate: state.open ? 90 : 0 }}
                            transition={shouldReduceMotion ? { duration: 0 } : chevronTransition}
                        >
                            <ChevronRight />
                        </motion.span>
                    </TraceIcon>
                </button>
            )}
        >
            {children}
        </CollapsibleTrigger>
    );
}

function TraceCollapsibleContent({
    className,
    children,
    ...props
}: ComponentProps<typeof CollapsibleContent>) {
    return (
        <CollapsibleContent data-slot="trace-collapsible-content" {...props}>
            <div
                data-slot="trace-collapsible-content-inner"
                className={cn(
                    "ms-[7px] mt-2 mb-1 min-w-0 border-s border-border ps-4 pe-1 text-sm leading-relaxed wrap-break-word text-muted-foreground",
                    className,
                )}
            >
                {children}
            </div>
        </CollapsibleContent>
    );
}

export {
    Trace,
    TraceLine,
    TraceIcon,
    TraceTitle,
    TraceDescription,
    TraceCollapsible,
    TraceCollapsibleTrigger,
    TraceCollapsibleContent,
};
```

## Links

- Interactive page: `/components/trace`
- shadcn Trace: https://ui.shadcn.com/docs/components/base/trace
