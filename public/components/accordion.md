---
title: Accordion
description: Stacks headings that reveal their content. A shadcn-compatible Accordion with the Untitled UI look.
base: base
component: true
---

# Accordion

Stacks headings that reveal their content. Gantry's Accordion keeps shadcn's four parts on Base UI's Accordion, takes the Untitled UI FAQ look, and animates the panel height with Motion.

## Quick reference

```tsx
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

<Accordion defaultValue={["trial"]}>
    <AccordionItem value="trial">
        <AccordionTrigger>Is there a free trial?</AccordionTrigger>
        <AccordionContent>Yes, every plan is free for 30 days.</AccordionContent>
    </AccordionItem>
</Accordion>;
```

- Default size: `default`, with 14px headings. `lg` is Untitled's FAQ size.
- One item opens at a time. Add `multiple` to allow several.
- `value` and `defaultValue` are arrays, even for a single open item.
- Panels stay mounted so Motion can finish the close. Closed panels are `inert`.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/accordion
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/accordion.json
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

3. Save the source in the [Source](#source) section as `components/ui/accordion.tsx`.

4. Update the import paths to match your project.

## Usage

### Sizes

```tsx
<Accordion>...</Accordion>
<Accordion size="md">...</Accordion>
<Accordion size="lg">...</Accordion>
```

### Several items open

```tsx
<Accordion multiple defaultValue={["privacy", "sessions"]}>
    ...
</Accordion>
```

### A disabled item

```tsx
<AccordionItem value="legacy" disabled>
    <AccordionTrigger>Legacy API</AccordionTrigger>
    <AccordionContent>No longer available.</AccordionContent>
</AccordionItem>
```

### Controlled

```tsx
const [openItems, setOpenItems] = useState(["trial"]);

<Accordion value={openItems} onValueChange={setOpenItems}>
    ...
</Accordion>;
```

## API reference

### Accordion

Accepts every prop of Base UI's `Accordion.Root`.

| Prop            | Type                                   | Default      | Description                                |
| --------------- | -------------------------------------- | ------------ | ------------------------------------------ |
| `size`          | `"default" \| "md" \| "lg"`            | `"default"`  | Heading size, spacing and icon size.       |
| `multiple`      | `boolean`                              | `false`      | Lets several items open at once.           |
| `defaultValue`  | `any[]`                                | none         | Open items when uncontrolled.              |
| `value`         | `any[]`                                | none         | Open items when controlled.                |
| `onValueChange` | `(value: any[], eventDetails) => void` | none         | Called when an item opens or closes.       |
| `disabled`      | `boolean`                              | `false`      | Disables every item.                       |
| `orientation`   | `"vertical" \| "horizontal"`           | `"vertical"` | Base UI's orientation.                     |
| `className`     | `string`                               | none         | Merged last, so its classes win conflicts. |

### AccordionItem

Accepts every prop of Base UI's `Accordion.Item`.

| Prop       | Type      | Default | Description          |
| ---------- | --------- | ------- | -------------------- |
| `value`    | `any`     | none    | Identifies the item. |
| `disabled` | `boolean` | `false` | Disables this item.  |

### AccordionTrigger

Accepts every prop of Base UI's `Accordion.Trigger` except `render`, which Gantry sets to draw the animated icon.

### AccordionContent

Accepts every prop of Base UI's `Accordion.Panel` except `render` and `keepMounted`, which Gantry sets. `hiddenUntilFound` has no effect, because a closed panel is collapsed and `inert` rather than `hidden`. `className` goes on the inner padded element.

### Attributes

| Attribute                            | Set on  | Effect                         |
| ------------------------------------ | ------- | ------------------------------ |
| `data-slot="accordion"`              | Root    | Set automatically.             |
| `data-size`                          | Root    | Set automatically from `size`. |
| `data-slot="accordion-item"`         | Item    | Set automatically.             |
| `data-slot="accordion-trigger"`      | Trigger | Set automatically.             |
| `data-slot="accordion-trigger-icon"` | Icon    | Set automatically.             |
| `data-slot="accordion-content"`      | Panel   | Set automatically.             |

## Variants

Accordion has no variants.

## Sizes

| Size      | Heading | Vertical padding | Icon |
| --------- | ------- | ---------------- | ---- |
| `default` | 14px    | 12px             | 16px |
| `md`      | 16px    | 16px             | 20px |
| `lg`      | 18px    | 20px             | 24px |

## Anatomy

```text
Accordion
└── AccordionItem
    ├── AccordionTrigger (h3 > button, icon)
    └── AccordionContent (panel > inner padded div)
```

## States

| State    | Treatment                                                                |
| -------- | ------------------------------------------------------------------------ |
| Hover    | Icon goes from `text-foreground/40` to `/55`, 100ms linear.              |
| Focus    | 2px outline, 2px offset, `outline-ring`.                                 |
| Open     | Panel height and opacity spring over 350ms. The plus turns into a minus. |
| Disabled | 50% opacity, no pointer events.                                          |

The keyboard moves with Tab, and Enter or Space toggles an item. Base UI 1.9 does not add arrow-key navigation.

## Required tokens

```css
@theme inline {
    --color-foreground: var(--foreground);
    --color-muted-foreground: var(--muted-foreground);
    --color-border: var(--border);
    --color-ring: var(--ring);
}

:root {
    --foreground: #171717;
    --muted-foreground: #171717b0;
    --border: #1717171f;
    --ring: var(--muted-foreground);
}

.dark {
    --foreground: #ececec;
    --muted-foreground: #ecececa8;
    --border: #ececec24;
}
```

## Differences from shadcn

| Topic         | shadcn                                   | Gantry                                     |
| ------------- | ---------------------------------------- | ------------------------------------------ |
| Sizes         | No `size` prop                           | `default`, `md`, `lg`                      |
| Icons         | Chevron up and down, swapped with CSS    | `PlusCircle` and `MinusCircle`, crossfaded |
| Panel motion  | `--accordion-panel-height` CSS keyframes | Motion spring on `height` and `opacity`    |
| Closed panels | Unmounted                                | Mounted and `inert`                        |
| Focus         | Ring and border                          | 2px outline with a 2px offset              |

## Rules

- Do give every item a stable `value`.
- Do pass arrays to `value` and `defaultValue`.
- Do use `size="lg"` for marketing FAQ sections.
- Do not pass `size="sm"`. It does not exist.
- Do not override `render` on the trigger or the content. Motion depends on it.
- Do not import icons from `lucide-react`.

## Source

`components/ui/accordion.tsx`

```tsx
import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { MinusCircle, PlusCircle } from "@untitledui/icons";
import { cn } from "cn";
import { type HTMLMotionProps, motion, useReducedMotion } from "motion/react";

const panelTransition = { type: "spring", bounce: 0, duration: 0.35 } as const;
const iconTransition = { type: "spring", bounce: 0, duration: 0.3 } as const;
const instantTransition = { duration: 0 } as const;

function Accordion({
    className,
    size = "default",
    ...props
}: AccordionPrimitive.Root.Props & { size?: "default" | "md" | "lg" }) {
    return (
        <AccordionPrimitive.Root
            data-slot="accordion"
            data-size={size}
            className={cn("group/accordion flex w-full flex-col", className)}
            {...props}
        />
    );
}

function AccordionItem({ className, ...props }: AccordionPrimitive.Item.Props) {
    return (
        <AccordionPrimitive.Item
            data-slot="accordion-item"
            className={cn("not-last:border-b", className)}
            {...props}
        />
    );
}

function AccordionTrigger({ className, children, ...props }: AccordionPrimitive.Trigger.Props) {
    const shouldReduceMotion = useReducedMotion();
    const transition = shouldReduceMotion ? instantTransition : iconTransition;

    return (
        <AccordionPrimitive.Header className="flex">
            <AccordionPrimitive.Trigger
                data-slot="accordion-trigger"
                className={cn(
                    "group/accordion-trigger relative flex flex-1 cursor-pointer items-start justify-between gap-4 rounded-md py-3 text-start text-sm font-medium text-foreground group-data-[size=lg]/accordion:py-5 group-data-[size=lg]/accordion:text-lg group-data-[size=md]/accordion:py-4 group-data-[size=md]/accordion:text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-disabled:pointer-events-none aria-disabled:opacity-50",
                    className,
                )}
                {...props}
                render={(triggerProps, state) => (
                    <button type="button" {...triggerProps}>
                        {triggerProps.children}
                        <span
                            data-slot="accordion-trigger-icon"
                            aria-hidden="true"
                            className="relative mt-px size-4 shrink-0 text-foreground/40 transition-colors duration-100 ease-linear group-hover/accordion-trigger:text-foreground/55 group-data-[size=lg]/accordion:size-6 group-data-[size=md]/accordion:size-5 [&_svg]:size-full"
                        >
                            <motion.span
                                className="absolute inset-0"
                                initial={false}
                                animate={{
                                    opacity: state.open ? 0 : 1,
                                    rotate: state.open ? 90 : 0,
                                }}
                                transition={transition}
                            >
                                <PlusCircle />
                            </motion.span>
                            <motion.span
                                className="absolute inset-0"
                                initial={false}
                                animate={{
                                    opacity: state.open ? 1 : 0,
                                    rotate: state.open ? 0 : -90,
                                }}
                                transition={transition}
                            >
                                <MinusCircle />
                            </motion.span>
                        </span>
                    </button>
                )}
            >
                {children}
            </AccordionPrimitive.Trigger>
        </AccordionPrimitive.Header>
    );
}

// Base UI hides a closed panel as soon as its CSS animations end, and it cannot see Motion's.
// Keeping the panel mounted and dropping `hidden` lets Motion finish, and `inert` keeps closed
// content out of the tab order.
function AccordionContent({ className, children, ...props }: AccordionPrimitive.Panel.Props) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <AccordionPrimitive.Panel
            data-slot="accordion-content"
            {...props}
            keepMounted
            render={({ hidden: _hidden, ...panelProps }, state) => (
                <motion.div
                    {...(panelProps as HTMLMotionProps<"div">)}
                    className="overflow-hidden"
                    inert={!state.open}
                    initial={false}
                    animate={
                        state.open ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }
                    }
                    transition={shouldReduceMotion ? instantTransition : panelTransition}
                />
            )}
        >
            <div
                className={cn(
                    "pe-8 pb-3 text-sm text-muted-foreground group-data-[size=lg]/accordion:pe-10 group-data-[size=lg]/accordion:pb-5 group-data-[size=lg]/accordion:text-base group-data-[size=md]/accordion:pb-4 group-data-[size=md]/accordion:text-base [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
                    className,
                )}
            >
                {children}
            </div>
        </AccordionPrimitive.Panel>
    );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
```

## Links

- Interactive page: `/components/accordion`
- Base UI Accordion: https://base-ui.com/react/components/accordion
- shadcn Accordion: https://ui.shadcn.com/docs/components/base/accordion
