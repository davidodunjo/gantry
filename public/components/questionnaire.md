---
title: Questionnaire
description: Asks a series of questions, one at a time. A shadcn-compatible Questionnaire with the Untitled UI look.
base: base
component: true
---

# Questionnaire

Asks a series of questions, one at a time. Gantry's Questionnaire keeps shadcn's fifteen parts on `@shadcn/react`, a real `<form>` with fieldsets and native radio and checkbox inputs. It takes Untitled UI's checkbox cards: each choice is a ringed card that takes a 2px `ring-primary` when chosen, with Gantry's Checkbox and Radio Group marks and a Kbd-style shortcut.

## Quick reference

```tsx
import {
    Questionnaire,
    QuestionnaireActions,
    QuestionnaireChoice,
    QuestionnaireChoices,
    QuestionnaireError,
    QuestionnaireItem,
    QuestionnaireNext,
    QuestionnairePrevious,
    QuestionnaireProgress,
    QuestionnaireSkip,
    QuestionnaireSubmit,
    QuestionnaireTitle,
} from "@/components/ui/questionnaire";

const items = [
    { name: "plan", required: true, choices: [{ value: "starter" }, { value: "team" }] },
] as const;

<Questionnaire items={items} shortcuts="letters" onSubmit={handleSubmit}>
    <QuestionnaireProgress />
    <QuestionnaireItem name="plan" required>
        <QuestionnaireTitle>Which plan fits your team?</QuestionnaireTitle>
        <QuestionnaireChoices>
            <QuestionnaireChoice value="starter">Starter</QuestionnaireChoice>
            <QuestionnaireChoice value="team">Team</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
    </QuestionnaireItem>
    <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
        <QuestionnaireNext />
        <QuestionnaireSubmit>Save answers</QuestionnaireSubmit>
    </QuestionnaireActions>
</Questionnaire>;
```

- Only the current question shows. Next, Skip, Previous and Submit appear when they apply.
- `items` mirrors the questions, so the root knows their order and choices before they render.
- An item is single choice by default. Add `multiple` for checkboxes.
- `required` blocks Next until an answer is chosen, and `QuestionnaireError` says why.
- Answers submit as form data under each item's `name`. Read them in `onSubmit`.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/questionnaire
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/questionnaire.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add @shadcn/react @untitledui/icons cn
```

2. Add Gantry's Button, whose `buttonVariants` the actions use.

3. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

4. Save the source in the [Source](#source) section as `components/ui/questionnaire.tsx`.

5. Update the import paths to match your project.

## Usage

### Descriptions

```tsx
<QuestionnaireItem name="plan" required>
    <QuestionnaireTitle>Which plan fits your team?</QuestionnaireTitle>
    <QuestionnaireDescription>You can change it later.</QuestionnaireDescription>
    <QuestionnaireChoices>
        <QuestionnaireChoice value="team">
            Team
            <QuestionnaireChoiceDescription>
                Shared workspaces for up to 20.
            </QuestionnaireChoiceDescription>
        </QuestionnaireChoice>
    </QuestionnaireChoices>
</QuestionnaireItem>
```

### Multiple answers

```tsx
<QuestionnaireItem name="features" multiple>
    …
</QuestionnaireItem>
```

### A written answer

`QuestionnaireInput` adds a text field below the choices.

```tsx
<QuestionnaireChoices>
    …
    <QuestionnaireInput aria-label="Another plan" placeholder="Type another answer…" />
</QuestionnaireChoices>
```

### Reading the answers

```tsx
function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    saveAnswers({ plan: formData.get("plan"), features: formData.getAll("features") });
}
```

### Custom progress

```tsx
<QuestionnaireProgress
    render={(props, state) => (
        <span {...props}>
            Step {state.current} of {state.total}
        </span>
    )}
/>
```

## API reference

### Questionnaire

Renders a `<form>` and accepts every native `<form>` attribute.

| Prop           | Type                            | Default   | Description                                       |
| -------------- | ------------------------------- | --------- | ------------------------------------------------- |
| `items`        | `QuestionnaireItemDefinition[]` | none      | Each question's `name`, `required` and `choices`. |
| `defaultItem`  | `string`                        | the first | The question shown first.                         |
| `item`         | `string`                        | none      | The current question. Use when controlled.        |
| `onItemChange` | `(item: string) => void`        | none      | Fires when the question changes.                  |
| `shortcuts`    | `"letters" \| "numbers"`        | none      | Keys that pick choices, shown on each card.       |
| `onSubmit`     | `FormEventHandler`              | none      | Receives the answers as form data.                |
| `className`    | `string`                        | none      | Merged last, so its classes win conflicts.        |

### QuestionnaireItem

Renders a `<fieldset>`.

| Prop             | Type                                                        | Default  | Description                          |
| ---------------- | ----------------------------------------------------------- | -------- | ------------------------------------ |
| `name`           | `string`                                                    | required | Form field name and question id.     |
| `required`       | `boolean`                                                   | `false`  | Blocks Next until answered.          |
| `multiple`       | `boolean`                                                   | `false`  | Checkboxes instead of radios.        |
| `invalid`        | `boolean`                                                   | `false`  | Forces the invalid state.            |
| `onStatusChange` | `(status: "unanswered" \| "answered" \| "skipped") => void` | none     | Fires when the answer state changes. |

### QuestionnaireChoice

Renders a `<label>` around a hidden native input.

| Prop             | Type                 | Default  | Description                      |
| ---------------- | -------------------- | -------- | -------------------------------- |
| `value`          | `string`             | required | Submitted value.                 |
| `disabled`       | `boolean`            | `false`  | Dims to 50% and blocks choosing. |
| `checked`        | `boolean`            | none     | Use when controlled.             |
| `defaultChecked` | `boolean`            | none     | Starts chosen.                   |
| `onChange`       | `ChangeEventHandler` | none     | Fires on the input's change.     |

### QuestionnaireProgress

Renders a `<div>`, "Question n of m" by default. `render` receives `{ current, total, first, last }`.

### QuestionnaireTitle, QuestionnaireDescription

Render a `<legend>` and a `<p>`. Both take `render`, such as `render={<CardTitle />}`.

### QuestionnaireChoices, QuestionnaireChoiceDescription, QuestionnaireError

Render a `<div>`, a `<span>` and a `<p>`. The error shows only when the item is invalid.

### QuestionnaireInput

Accepts every native `<input>` attribute except `name` and `form`. `type` is a text-like input type.

### QuestionnaireActions

A `<div>` grid: Previous on the left, Skip and Next or Submit on the right.

### QuestionnairePrevious, QuestionnaireSkip, QuestionnaireNext, QuestionnaireSubmit

Render a `<button>` with Button's look and take `variant` and `size`. Defaults: Previous `outline`, Skip `ghost`, Next and Submit `default`. Each hides itself when it does not apply.

### Attributes

| Attribute                          | Set on | Effect                                     |
| ---------------------------------- | ------ | ------------------------------------------ |
| `data-slot="questionnaire"`        | Root   | Set automatically.                         |
| `data-slot="questionnaire-item"`   | Item   | Set automatically.                         |
| `data-slot="questionnaire-choice"` | Choice | Set automatically.                         |
| `data-type`                        | Choice | `radio` or `checkbox`.                     |
| `data-checked`, `data-unchecked`   | Choice | Present by answer.                         |
| `data-shortcut`                    | Choice | The choice's key, when `shortcuts` is set. |
| `data-invalid`, `data-disabled`    | Choice | Present by state.                          |
| `data-filled`                      | Input  | Present when the field has text.           |

## Variants

Questionnaire has no variants. A choice is a radio or a checkbox by its item's `multiple`.

## Sizes

Questionnaire has one size. Choices are 44px or taller with 16px by 12px padding and 12px corners; the mark is 16px. The title is 16px, and descriptions and choices are 14px.

## Anatomy

```text
Questionnaire
├── QuestionnaireProgress (optional)
├── QuestionnaireItem (one per question)
│   ├── QuestionnaireTitle
│   ├── QuestionnaireDescription (optional)
│   ├── QuestionnaireChoices
│   │   ├── QuestionnaireChoice
│   │   │   └── QuestionnaireChoiceDescription (optional)
│   │   └── QuestionnaireInput (optional)
│   └── QuestionnaireError (optional)
└── QuestionnaireActions
    ├── QuestionnairePrevious
    ├── QuestionnaireSkip
    ├── QuestionnaireNext
    └── QuestionnaireSubmit
```

## States

| State    | Look                                                       |
| -------- | ---------------------------------------------------------- |
| Hover    | The card darkens 3%.                                       |
| Chosen   | 2px `ring-primary`; the mark fills with `bg-primary`.      |
| Focus    | 2px `outline-ring`, offset 2px, around the card.           |
| Invalid  | `ring-destructive/40` and a 14px `text-destructive` error. |
| Disabled | 50% opacity.                                               |

Changes take 100ms, linear.

## Required tokens

```css
@theme inline {
    --color-foreground: var(--foreground);
    --color-muted-foreground: var(--muted-foreground);
    --color-card: var(--card);
    --color-border: var(--border);
    --color-input: var(--input);
    --color-primary: var(--primary);
    --color-primary-foreground: var(--primary-foreground);
    --color-ring: var(--ring);
    --color-destructive: var(--destructive);
}

:root {
    --foreground: #171717;
    --muted-foreground: #171717b0;
    --card: #fbfbfb;
    --border: #1717171f;
    --input: color-mix(in srgb, var(--foreground) 18%, transparent);
    --primary: var(--foreground);
    --primary-foreground: var(--background);
    --ring: var(--muted-foreground);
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

| Topic    | shadcn                                      | Gantry                                                       |
| -------- | ------------------------------------------- | ------------------------------------------------------------ |
| Choice   | 8px corners, border, `bg-muted` when chosen | 12px card with `ring-border`, 2px `ring-primary` when chosen |
| Mark     | Bordered box, check icon                    | Gantry's Checkbox and Radio Group marks                      |
| Shortcut | Mono 10px key                               | Sans 12px key, as Kbd                                        |
| Input    | 32px field                                  | 44px card-shaped field matching the choices                  |
| Skip     | `outline`                                   | `ghost`, so Next stays the clear primary action              |
| Focus    | 3px translucent ring                        | 2px `outline-ring`, offset 2px                               |
| Icon     | Lucide check                                | Untitled `Check`                                             |

## Rules

- Do keep `items` and the rendered questions in the same order with the same names.
- Do put `QuestionnaireError` in every required item.
- Do keep questions to one idea each, with five choices or fewer.
- Do not nest a Questionnaire inside another form.

## Source

`components/ui/questionnaire.tsx`

```tsx
import { Questionnaire as QuestionnairePrimitive } from "@shadcn/react/questionnaire";
import { Check } from "@untitledui/icons";
import { cn } from "cn";
import type { ComponentProps } from "react";
import { type Button, buttonVariants } from "@/components/ui/button";

type QuestionnaireButtonProps = Pick<ComponentProps<typeof Button>, "size" | "variant">;

function Questionnaire({
    className,
    ...props
}: ComponentProps<typeof QuestionnairePrimitive.Root>) {
    return (
        <QuestionnairePrimitive.Root
            data-slot="questionnaire"
            className={cn("flex w-full min-w-0 flex-col gap-4", className)}
            {...props}
        />
    );
}

function QuestionnaireProgress({
    className,
    ...props
}: ComponentProps<typeof QuestionnairePrimitive.Progress>) {
    return (
        <QuestionnairePrimitive.Progress
            data-slot="questionnaire-progress"
            className={cn(
                "min-h-[1lh] w-fit min-w-[14ch] text-xs font-medium text-muted-foreground tabular-nums",
                className,
            )}
            {...props}
        />
    );
}

function QuestionnaireItem({
    className,
    ...props
}: ComponentProps<typeof QuestionnairePrimitive.Item>) {
    return (
        <QuestionnairePrimitive.Item
            data-slot="questionnaire-item"
            className={cn(
                "flex min-w-0 flex-col gap-4 border-0 p-0 outline-none data-hidden:hidden",
                className,
            )}
            {...props}
        />
    );
}

function QuestionnaireTitle({
    className,
    ...props
}: ComponentProps<typeof QuestionnairePrimitive.Title>) {
    return (
        <QuestionnairePrimitive.Title
            data-slot="questionnaire-title"
            className={cn(
                "mb-1 text-base leading-6 font-medium text-pretty text-foreground [&:not(:has(~[data-slot=questionnaire-description]))]:mb-4",
                className,
            )}
            {...props}
        />
    );
}

function QuestionnaireDescription({
    className,
    ...props
}: ComponentProps<typeof QuestionnairePrimitive.Description>) {
    return (
        <QuestionnairePrimitive.Description
            data-slot="questionnaire-description"
            className={cn("text-sm font-normal text-pretty text-muted-foreground", className)}
            {...props}
        />
    );
}

function QuestionnaireChoices({
    className,
    ...props
}: ComponentProps<typeof QuestionnairePrimitive.Choices>) {
    return (
        <QuestionnairePrimitive.Choices
            data-slot="questionnaire-choices"
            className={cn("group/questionnaire-choices grid min-w-0 gap-2", className)}
            {...props}
        />
    );
}

function QuestionnaireChoice({
    children,
    className,
    ...props
}: ComponentProps<typeof QuestionnairePrimitive.Choice>) {
    return (
        <QuestionnairePrimitive.Choice
            data-slot="questionnaire-choice"
            className={cn(
                "group/questionnaire-choice relative flex min-h-11 cursor-pointer items-start gap-3 rounded-xl bg-card px-4 py-3 text-start text-sm text-foreground ring-1 ring-border transition-[background-color,box-shadow] duration-100 ease-linear select-none ring-inset hover:bg-[color-mix(in_srgb,var(--card),var(--foreground)_3%)] has-[>input:focus-visible]:outline-2 has-[>input:focus-visible]:outline-offset-2 has-[>input:focus-visible]:outline-ring data-invalid:ring-destructive/40 data-checked:ring-2 data-checked:ring-primary data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-disabled:opacity-50",
                className,
            )}
            {...props}
        >
            <QuestionnairePrimitive.ChoiceInput
                data-slot="questionnaire-choice-input"
                className="absolute inset-0 z-10 size-full cursor-pointer opacity-0"
            />
            <span
                aria-hidden="true"
                data-slot="questionnaire-choice-indicator"
                className="pointer-events-none relative mt-0.5 grid size-4 shrink-0 place-content-center rounded-[4px] bg-card text-primary-foreground ring-1 ring-input transition-[background-color,box-shadow] duration-100 ease-linear ring-inset group-data-[type=radio]/questionnaire-choice:rounded-full group-data-checked/questionnaire-choice:bg-primary group-data-checked/questionnaire-choice:ring-primary"
            >
                <span
                    data-slot="questionnaire-choice-indicator-dot"
                    className="size-1.5 scale-75 rounded-full bg-primary-foreground opacity-0 transition-[opacity,scale] duration-100 ease-linear group-data-[type=checkbox]/questionnaire-choice:hidden group-data-checked/questionnaire-choice:scale-100 group-data-checked/questionnaire-choice:opacity-100"
                />
                <Check
                    data-slot="questionnaire-choice-indicator-check"
                    className="hidden size-3 stroke-[3.5] group-data-[type=checkbox]/questionnaire-choice:group-data-checked/questionnaire-choice:block"
                />
            </span>
            <QuestionnairePrimitive.ChoiceLabel
                data-slot="questionnaire-choice-label"
                className="flex min-w-0 flex-1 flex-col gap-0.5 leading-5 font-medium"
            >
                {children}
            </QuestionnairePrimitive.ChoiceLabel>
            <QuestionnairePrimitive.ChoiceShortcut
                data-slot="questionnaire-choice-shortcut"
                className="pointer-events-none ms-auto hidden h-5 min-w-5 shrink-0 items-center justify-center rounded px-1 text-xs font-medium text-muted-foreground ring-1 ring-border ring-inset group-data-[shortcut]/questionnaire-choice:inline-flex"
            />
        </QuestionnairePrimitive.Choice>
    );
}

function QuestionnaireChoiceDescription({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="questionnaire-choice-description"
            className={cn("font-normal text-muted-foreground", className)}
            {...props}
        />
    );
}

function QuestionnaireInput({
    className,
    ...props
}: ComponentProps<typeof QuestionnairePrimitive.Input>) {
    return (
        <div data-slot="questionnaire-input-wrapper" className="relative w-full min-w-0">
            <QuestionnairePrimitive.Input
                data-slot="questionnaire-input"
                className={cn(
                    "h-11 w-full min-w-0 rounded-xl bg-card px-4 text-sm text-foreground shadow-xs ring-1 ring-input transition-shadow duration-100 ease-linear outline-none ring-inset placeholder:font-normal placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-secondary disabled:text-muted-foreground aria-invalid:ring-destructive/40 data-filled:ring-2 data-filled:ring-primary",
                    className,
                )}
                {...props}
            />
        </div>
    );
}

function QuestionnaireError({
    className,
    ...props
}: ComponentProps<typeof QuestionnairePrimitive.Error>) {
    return (
        <QuestionnairePrimitive.Error
            data-slot="questionnaire-error"
            className={cn("-mt-2 text-sm font-normal text-destructive", className)}
            {...props}
        />
    );
}

function QuestionnaireActions({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="questionnaire-actions"
            className={cn(
                "grid w-full grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2",
                className,
            )}
            {...props}
        />
    );
}

function QuestionnairePrevious({
    children,
    className,
    size = "default",
    variant = "outline",
    ...props
}: ComponentProps<typeof QuestionnairePrimitive.Previous> & QuestionnaireButtonProps) {
    return (
        <QuestionnairePrimitive.Previous
            data-slot="questionnaire-previous"
            className={cn(
                buttonVariants({ size, variant }),
                "col-start-1 row-start-1 justify-self-start data-hidden:hidden",
                className,
            )}
            {...props}
        >
            {children ?? "Previous"}
        </QuestionnairePrimitive.Previous>
    );
}

function QuestionnaireSkip({
    children,
    className,
    size = "default",
    variant = "ghost",
    ...props
}: ComponentProps<typeof QuestionnairePrimitive.Skip> & QuestionnaireButtonProps) {
    return (
        <QuestionnairePrimitive.Skip
            data-slot="questionnaire-skip"
            className={cn(
                buttonVariants({ size, variant }),
                "col-start-2 row-start-1 justify-self-end data-hidden:hidden",
                className,
            )}
            {...props}
        >
            {children ?? "Skip"}
        </QuestionnairePrimitive.Skip>
    );
}

function QuestionnaireNext({
    children,
    className,
    size = "default",
    variant = "default",
    ...props
}: ComponentProps<typeof QuestionnairePrimitive.Next> & QuestionnaireButtonProps) {
    return (
        <QuestionnairePrimitive.Next
            data-slot="questionnaire-next"
            className={cn(
                buttonVariants({ size, variant }),
                "col-start-3 row-start-1 justify-self-end data-hidden:hidden",
                className,
            )}
            {...props}
        >
            {children ?? "Next"}
        </QuestionnairePrimitive.Next>
    );
}

function QuestionnaireSubmit({
    children,
    className,
    size = "default",
    variant = "default",
    ...props
}: ComponentProps<typeof QuestionnairePrimitive.Submit> & QuestionnaireButtonProps) {
    return (
        <QuestionnairePrimitive.Submit
            data-slot="questionnaire-submit"
            className={cn(
                buttonVariants({ size, variant }),
                "col-start-3 row-start-1 justify-self-end data-hidden:hidden",
                className,
            )}
            {...props}
        >
            {children ?? "Submit"}
        </QuestionnairePrimitive.Submit>
    );
}

export {
    Questionnaire,
    QuestionnaireActions,
    QuestionnaireChoice,
    QuestionnaireChoiceDescription,
    QuestionnaireChoices,
    QuestionnaireDescription,
    QuestionnaireError,
    QuestionnaireInput,
    QuestionnaireItem,
    QuestionnaireNext,
    QuestionnairePrevious,
    QuestionnaireProgress,
    QuestionnaireSkip,
    QuestionnaireSubmit,
    QuestionnaireTitle,
};
```

## Links

- Interactive page: `/components/questionnaire`
- shadcn Questionnaire: https://ui.shadcn.com/docs/components/base/questionnaire
