---
title: Collapsible
description: Shows and hides a block of content. A shadcn-compatible Collapsible with Motion on the panel.
base: base
component: true
---

# Collapsible

Shows and hides a block of content. Gantry's Collapsible keeps shadcn's three parts on Base UI and adds the same Motion height animation as Accordion, with no styling of its own.

## Quick reference

```tsx
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

<Collapsible>
    <CollapsibleTrigger render={<Button variant="outline" />}>Order details</CollapsibleTrigger>
    <CollapsibleContent>Shipped on Tuesday.</CollapsibleContent>
</Collapsible>;
```

- Unstyled. Style the trigger with `render` and the content with your own markup.
- The panel stays mounted so Motion can finish the close. A closed panel is `inert`.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/collapsible
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/collapsible.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add @base-ui/react motion
```

2. Save the source in the [Source](#source) section as `components/ui/collapsible.tsx`.

3. Update the import paths to match your project.

## Usage

### Open by default

```tsx
<Collapsible defaultOpen>...</Collapsible>
```

### Controlled

```tsx
const [isOpen, setIsOpen] = useState(false);

<Collapsible open={isOpen} onOpenChange={setIsOpen}>
    ...
</Collapsible>;
```

### Disabled

```tsx
<Collapsible disabled>...</Collapsible>
```

## API reference

### Collapsible

Accepts every prop of Base UI's `Collapsible.Root`.

| Prop           | Type                                    | Default | Description                      |
| -------------- | --------------------------------------- | ------- | -------------------------------- |
| `defaultOpen`  | `boolean`                               | `false` | Initial state when uncontrolled. |
| `open`         | `boolean`                               | none    | State when controlled.           |
| `onOpenChange` | `(open: boolean, eventDetails) => void` | none    | Called when the state changes.   |
| `disabled`     | `boolean`                               | `false` | Stops the trigger toggling.      |

### CollapsibleTrigger

Accepts every prop of Base UI's `Collapsible.Trigger`, including `render`.

### CollapsibleContent

Accepts every prop of Base UI's `Collapsible.Panel` except `render` and `keepMounted`, which Gantry sets. `hiddenUntilFound` has no effect, because a closed panel is collapsed and `inert` rather than `hidden`.

### Attributes

| Attribute                         | Set on  | Effect             |
| --------------------------------- | ------- | ------------------ |
| `data-slot="collapsible"`         | Root    | Set automatically. |
| `data-slot="collapsible-trigger"` | Trigger | Set automatically. |
| `data-slot="collapsible-content"` | Panel   | Set automatically. |

## Variants

Collapsible has no variants.

## Sizes

Collapsible has no sizes.

## Anatomy

```text
Collapsible
├── CollapsibleTrigger
└── CollapsibleContent
```

## States

| State  | Treatment                                   |
| ------ | ------------------------------------------- |
| Open   | Panel height and opacity spring over 350ms. |
| Closed | Height 0, `inert`, out of the tab order.    |

## Required tokens

Collapsible reads no design tokens.

## Differences from shadcn

| Topic         | shadcn    | Gantry                                  |
| ------------- | --------- | --------------------------------------- |
| Panel motion  | None      | Motion spring on `height` and `opacity` |
| Closed panels | Unmounted | Mounted and `inert`                     |

## Rules

- Do use `render` to style the trigger.
- Do not override `render` on the content. Motion depends on it.
- Do not use `Collapsible` for a list of sections. Use `Accordion`.

## Source

`components/ui/collapsible.tsx`

```tsx
import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible";
import { type HTMLMotionProps, motion, useReducedMotion } from "motion/react";

const panelTransition = { type: "spring", bounce: 0, duration: 0.35 } as const;
const instantTransition = { duration: 0 } as const;

function Collapsible({ ...props }: CollapsiblePrimitive.Root.Props) {
    return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />;
}

function CollapsibleTrigger({ ...props }: CollapsiblePrimitive.Trigger.Props) {
    return <CollapsiblePrimitive.Trigger data-slot="collapsible-trigger" {...props} />;
}

// Base UI hides a closed panel as soon as its CSS animations end, and it cannot see Motion's.
// Keeping the panel mounted and dropping `hidden` lets Motion finish, and `inert` keeps closed
// content out of the tab order.
function CollapsibleContent({ ...props }: CollapsiblePrimitive.Panel.Props) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <CollapsiblePrimitive.Panel
            data-slot="collapsible-content"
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
        />
    );
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent };
```

## Links

- Interactive page: `/components/collapsible`
- Base UI Collapsible: https://base-ui.com/react/components/collapsible
- shadcn Collapsible: https://ui.shadcn.com/docs/components/base/collapsible
