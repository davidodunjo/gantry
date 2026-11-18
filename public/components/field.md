---
title: Field
description: Pairs a control with its label, help and error. A shadcn-compatible Field with the Untitled UI look.
base: base
component: true
---

# Field

Pairs a control with its label, help and error. Gantry's Field keeps shadcn's ten parts and takes Untitled UI's label and hint type.

## Quick reference

```tsx
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

<Field>
    <FieldLabel htmlFor="email">Email</FieldLabel>
    <Input id="email" type="email" />
    <FieldDescription>We only use this to sign in.</FieldDescription>
</Field>;
```

- Field only lays parts out. Connect label and control with `htmlFor` and `id`.
- Mark errors with `data-invalid` on `Field` and `aria-invalid` on the control.
- Mark disabled with `data-disabled` on `Field` and `disabled` on the control.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/field
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/field.json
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

2. Add Gantry's `label` and `separator` components.

3. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

4. Save the source in the [Source](#source) section as `components/ui/field.tsx`.

5. Update the import paths to match your project.

## Usage

### Errors

`FieldError` takes children, or an `errors` array from a form library. It removes duplicates and lists several errors as bullets.

```tsx
<Field data-invalid>
    <FieldLabel htmlFor="password">Password</FieldLabel>
    <Input id="password" type="password" aria-invalid />
    <FieldError errors={[{ message: "Use at least 8 characters." }]} />
</Field>
```

### Horizontal

```tsx
<Field orientation="horizontal">
    <Checkbox id="terms" />
    <FieldContent>
        <FieldLabel htmlFor="terms">Accept the terms</FieldLabel>
        <FieldDescription>You can read them first.</FieldDescription>
    </FieldContent>
</Field>
```

### Group with a legend

```tsx
<FieldSet>
    <FieldLegend>Profile</FieldLegend>
    <FieldDescription>This appears on your team page.</FieldDescription>
    <FieldGroup>
        <Field>...</Field>
        <Field>...</Field>
    </FieldGroup>
</FieldSet>
```

### Choice cards

Wrap a `Field` in a `FieldLabel` to make the whole card clickable.

```tsx
<RadioGroup defaultValue="team">
    <FieldLabel htmlFor="team">
        <Field orientation="horizontal">
            <FieldContent>
                <FieldTitle>Team</FieldTitle>
                <FieldDescription>Up to 50 people.</FieldDescription>
            </FieldContent>
            <RadioGroupItem id="team" value="team" />
        </Field>
    </FieldLabel>
</RadioGroup>
```

### Separator

```tsx
<FieldSeparator>Or</FieldSeparator>
```

## API reference

### Field

Accepts every native `<div>` attribute.

| Prop          | Type                                         | Default      | Description                                                         |
| ------------- | -------------------------------------------- | ------------ | ------------------------------------------------------------------- |
| `orientation` | `"vertical" \| "horizontal" \| "responsive"` | `"vertical"` | `responsive` turns horizontal when its `FieldGroup` is wide enough. |

### FieldLegend

Accepts every native `<legend>` attribute.

| Prop      | Type                  | Default    | Description             |
| --------- | --------------------- | ---------- | ----------------------- |
| `variant` | `"legend" \| "label"` | `"legend"` | 16px or 14px text size. |

### FieldError

Accepts every native `<div>` attribute.

| Prop     | Type                                       | Default | Description                                  |
| -------- | ------------------------------------------ | ------- | -------------------------------------------- |
| `errors` | `Array<{ message?: string } \| undefined>` | none    | Messages to show when there are no children. |

### FieldLabel

Accepts every prop of `Label`.

### FieldSet, FieldGroup, FieldContent, FieldTitle, FieldDescription, FieldSeparator

Accept every native attribute of `<fieldset>`, `<div>`, `<div>`, `<div>`, `<p>` and `<div>`.

### Attributes

Each part sets `data-slot` to its kebab-case name, such as `field-description`. `FieldTitle` sets `field-label`, as shadcn does. `Field` also sets `data-orientation`.

## Variants

| Orientation  | Layout                                                  |
| ------------ | ------------------------------------------------------- |
| `vertical`   | Label, control and help stack with a 6px gap.           |
| `horizontal` | Parts sit in a row with a 12px gap.                     |
| `responsive` | Stacks, then a row when its `FieldGroup` is 448px wide. |

## Sizes

Field has one size: 14px label, help and error text.

## Anatomy

```text
FieldSet
├── FieldLegend
├── FieldDescription
└── FieldGroup
    ├── Field
    │   ├── FieldLabel
    │   ├── Control
    │   ├── FieldDescription
    │   └── FieldError
    └── FieldSeparator
```

## States

| State        | Treatment                                            |
| ------------ | ---------------------------------------------------- |
| Invalid      | `FieldError` in `destructive`, fading in over 150ms. |
| Disabled     | Label and description at 50% opacity.                |
| Card hover   | The card's ring goes to `ring-input`.                |
| Card checked | 2px `ring-primary`.                                  |

## Required tokens

```css
@theme inline {
    --color-foreground: var(--foreground);
    --color-muted-foreground: var(--muted-foreground);
    --color-border: var(--border);
    --color-input: var(--input);
    --color-ring: var(--ring);
    --color-primary: var(--primary);
    --color-destructive: var(--destructive);
}
```

## Differences from shadcn

| Topic      | shadcn                    | Gantry                                      |
| ---------- | ------------------------- | ------------------------------------------- |
| Field gap  | 8px                       | 6px vertical, 12px horizontal               |
| Card edges | Border with a tinted fill | Inset ring, 2px `ring-primary` when checked |
| Separator  | Label masked with a fill  | Two lines around the label, on any surface  |
| Error      | Appears at once           | Motion fade over 150ms                      |

## Rules

- Do connect every label to its control with `htmlFor` and `id`.
- Do set `data-invalid` on `Field` and `aria-invalid` on the control together.
- Do show `FieldError` in place of `FieldDescription` when there is an error.
- Do not import icons from `lucide-react`.

## Source

`components/ui/field.tsx`

```tsx
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { type HTMLMotionProps, motion, useReducedMotion } from "motion/react";
import type { ComponentProps, ReactNode } from "react";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { transitions } from "@/design/motion";

function FieldSet({ className, ...props }: ComponentProps<"fieldset">) {
    return (
        <fieldset
            data-slot="field-set"
            className={cn(
                "flex min-w-0 flex-col gap-4 has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3",
                className,
            )}
            {...props}
        />
    );
}

function FieldLegend({
    className,
    variant = "legend",
    ...props
}: ComponentProps<"legend"> & { variant?: "legend" | "label" }) {
    return (
        <legend
            data-slot="field-legend"
            data-variant={variant}
            className={cn(
                "mb-1.5 font-medium text-foreground/80 data-[variant=label]:text-sm data-[variant=legend]:text-base",
                className,
            )}
            {...props}
        />
    );
}

function FieldGroup({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="field-group"
            className={cn(
                "group/field-group @container/field-group flex w-full flex-col gap-5 *:data-[slot=field-group]:gap-4",
                className,
            )}
            {...props}
        />
    );
}

const fieldVariants = cva("group/field flex w-full data-[invalid=true]:text-destructive", {
    variants: {
        orientation: {
            vertical: "flex-col gap-1.5 *:w-full [&>.sr-only]:w-auto",
            horizontal:
                "flex-row items-center gap-3 has-[>[data-slot=field-content]]:items-start *:data-[slot=field-label]:flex-auto has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-0.5",
            responsive:
                "flex-col gap-1.5 *:w-full @md/field-group:flex-row @md/field-group:items-center @md/field-group:gap-3 @md/field-group:*:w-auto @md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:*:data-[slot=field-label]:flex-auto [&>.sr-only]:w-auto @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-0.5",
        },
    },
    defaultVariants: {
        orientation: "vertical",
    },
});

function Field({
    className,
    orientation = "vertical",
    ...props
}: ComponentProps<"div"> & VariantProps<typeof fieldVariants>) {
    return (
        <div
            role="group"
            data-slot="field"
            data-orientation={orientation}
            className={cn(fieldVariants({ orientation }), className)}
            {...props}
        />
    );
}

function FieldContent({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="field-content"
            className={cn(
                "group/field-content flex flex-1 flex-col gap-0.5 leading-snug",
                className,
            )}
            {...props}
        />
    );
}

function FieldLabel({ className, ...props }: ComponentProps<typeof Label>) {
    return (
        <Label
            data-slot="field-label"
            className={cn(
                "group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50 has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:cursor-pointer has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:rounded-xl has-[>[data-slot=field]]:ring-1 has-[>[data-slot=field]]:ring-border has-[>[data-slot=field]]:transition-shadow has-[>[data-slot=field]]:duration-feedback has-[>[data-slot=field]]:ease-feedback has-[>[data-slot=field]]:ring-inset has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]]:hover:ring-input has-[>[data-slot=field]]:has-data-checked:ring-2 has-[>[data-slot=field]]:has-data-checked:ring-primary has-[>[data-slot=field]]:has-[:focus-visible]:ring-2 has-[>[data-slot=field]]:has-[:focus-visible]:ring-ring *:data-[slot=field]:p-4",
                className,
            )}
            {...props}
        />
    );
}

function FieldTitle({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="field-label"
            className={cn(
                "flex w-fit items-center gap-2 text-sm leading-snug font-medium text-foreground/80 group-data-[disabled=true]/field:opacity-50",
                className,
            )}
            {...props}
        />
    );
}

function FieldDescription({ className, ...props }: ComponentProps<"p">) {
    return (
        <p
            data-slot="field-description"
            className={cn(
                "text-left text-sm leading-normal font-normal text-muted-foreground group-has-data-horizontal/field:text-balance group-data-[disabled=true]/field:opacity-50 last:mt-0 nth-last-2:-mt-0.5 [&>a]:underline [&>a]:underline-offset-3 [&>a:hover]:text-foreground [[data-variant=legend]+&]:-mt-1.5",
                className,
            )}
            {...props}
        />
    );
}

function FieldSeparator({ children, className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="field-separator"
            data-content={!!children}
            className={cn("flex h-5 items-center gap-2 text-sm", className)}
            {...props}
        >
            <Separator className="min-w-0 flex-1" />
            {children && (
                <>
                    <span
                        data-slot="field-separator-content"
                        className="shrink-0 text-muted-foreground"
                    >
                        {children}
                    </span>
                    <Separator className="min-w-0 flex-1" />
                </>
            )}
        </div>
    );
}

function FieldError({
    className,
    children,
    errors,
    ...props
}: ComponentProps<"div"> & { errors?: Array<{ message?: string } | undefined> }) {
    const shouldReduceMotion = useReducedMotion();
    const uniqueMessages = [
        ...new Set(errors?.flatMap((error) => (error?.message ? [error.message] : []))),
    ];
    const content: ReactNode =
        children ??
        (uniqueMessages.length > 1 ? (
            <ul className="ml-4 flex list-disc flex-col gap-1">
                {uniqueMessages.map((message) => (
                    <li key={message}>{message}</li>
                ))}
            </ul>
        ) : (
            uniqueMessages[0]
        ));

    if (!content) return null;

    return (
        <motion.div
            {...(props as HTMLMotionProps<"div">)}
            role="alert"
            data-slot="field-error"
            className={cn("text-sm font-normal text-destructive", className)}
            initial={shouldReduceMotion ? false : { opacity: 0, y: -2 }}
            animate={{ opacity: 1, y: 0 }}
            transition={transitions.reveal}
        >
            {content}
        </motion.div>
    );
}

export {
    Field,
    FieldLabel,
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldLegend,
    FieldSeparator,
    FieldSet,
    FieldContent,
    FieldTitle,
};
```

## Links

- Interactive page: `/components/field`
- Untitled UI inputs: https://www.untitledui.com/react/components/inputs
- shadcn Field: https://ui.shadcn.com/docs/components/base/field
