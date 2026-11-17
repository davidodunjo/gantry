---
title: Calendar
description: Picks a date or a range of dates. A shadcn-compatible Calendar with the Untitled UI look.
base: base
component: true
---

# Calendar

Picks a date or a range of dates. Gantry's Calendar keeps shadcn's two exports, built on React DayPicker 10, and applies Untitled UI's date picker: 40px round day buttons, a dot under today, a solid fill for selected days and a soft band across a range. Months slide when you change them.

## Quick reference

```tsx
import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";

const [date, setDate] = useState<Date | undefined>(new Date());

<Calendar mode="single" selected={date} onSelect={setDate} />;
```

- `mode` is `single`, `multiple` or `range`, as in DayPicker.
- `captionLayout="dropdown"` swaps the month label for month and year selects.
- The month change animates by default. Pass `animate={false}` to turn it off.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/calendar
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/calendar.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add react-day-picker @untitledui/icons cn
```

2. Add the design tokens and the calendar animations in the [Required tokens](#required-tokens) section to your global CSS.

3. Add [Button](/components/button.md) if you have not.

4. Save the source in the [Source](#source) section as `components/ui/calendar.tsx`.

5. Update the import paths to match your project.

## Usage

### Range

```tsx
import type { DateRange } from "react-day-picker";

const [range, setRange] = useState<DateRange | undefined>();

<Calendar mode="range" selected={range} onSelect={setRange} />;
```

### Dropdown caption

```tsx
<Calendar mode="single" selected={date} onSelect={setDate} captionLayout="dropdown" />
```

### Two months

```tsx
<Calendar mode="range" numberOfMonths={2} selected={range} onSelect={setRange} />
```

### Disabled days

```tsx
<Calendar mode="single" disabled={{ before: new Date() }} />
```

## API reference

### Calendar

Accepts every prop of DayPicker's `DayPicker`.

| Prop              | Type                                                             | Default   | Description                                |
| ----------------- | ---------------------------------------------------------------- | --------- | ------------------------------------------ |
| `mode`            | `"single" \| "multiple" \| "range"`                              | none      | Selection mode.                            |
| `selected`        | `Date \| Date[] \| DateRange`                                    | none      | Selected value, shaped by `mode`.          |
| `onSelect`        | `(value) => void`                                                | none      | Called when the selection changes.         |
| `captionLayout`   | `"label" \| "dropdown" \| "dropdown-months" \| "dropdown-years"` | `"label"` | Caption style.                             |
| `numberOfMonths`  | `number`                                                         | `1`       | Months shown side by side from 768px.      |
| `showOutsideDays` | `boolean`                                                        | `true`    | Shows days of the next and previous month. |
| `animate`         | `boolean`                                                        | `true`    | Slides the weeks when the month changes.   |
| `disabled`        | `Matcher \| Matcher[]`                                           | none      | Days that cannot be picked.                |
| `buttonVariant`   | Button `variant`                                                 | `"ghost"` | Variant of the previous and next buttons.  |

### CalendarDayButton

The day cell's button. Pass it through `components={{ DayButton }}` only when you replace it.

### Attributes

| Attribute                            | Set on     | Effect                          |
| ------------------------------------ | ---------- | ------------------------------- |
| `data-slot="calendar"`               | Root       | Set automatically.              |
| `data-today`                         | Day button | Tints the day and adds the dot. |
| `data-selected`                      | Day button | Fills a single selected day.    |
| `data-range-start`, `data-range-end` | Day button | Fills the range ends.           |
| `data-range-middle`                  | Day button | Leaves the band showing.        |

## Variants

Calendar has no variants.

## Sizes

Calendar has one size, from Untitled: 40px day cells, 32px previous and next buttons, 20px chevrons.

## Anatomy

| Part       | Value                                                      | Purpose                 |
| ---------- | ---------------------------------------------------------- | ----------------------- |
| Caption    | `text-sm font-medium text-foreground/80`, centered         | Month and year.         |
| Nav        | Ghost Buttons, `size-8`, `ChevronLeft` and `ChevronRight`  | Changes month.          |
| Weekdays   | Two letters, `text-sm font-medium text-foreground/80`      | Column labels.          |
| Day        | `size-10 rounded-full`, `text-foreground/80`               | Picks a date.           |
| Today      | `bg-secondary`, `font-medium`, 4px dot 4px from the bottom | Marks the current date. |
| Range band | `bg-secondary` on the cells, rounded at both ends          | Joins the range.        |

## States

| State        | Treatment                                                          |
| ------------ | ------------------------------------------------------------------ |
| Hover        | `bg-accent`, `text-foreground`.                                    |
| Selected     | `bg-primary`, `text-primary-foreground`, dot turns the same color. |
| Range ends   | Same as selected, over the band.                                   |
| Range middle | No fill on the button, so the band shows.                          |
| Outside      | 50% opacity.                                                       |
| Disabled     | 50% opacity.                                                       |
| Month change | Weeks slide out and in, caption fades, 350ms ease-out.             |

## Required tokens

Calendar reads these CSS variables and animations. The values are Gantry's theme. DayPicker adds and removes each animation class with `classList`, so every animation must be one class with no spaces.

```css
@theme inline {
    --color-primary: var(--primary);
    --color-primary-foreground: var(--primary-foreground);
    --color-secondary: var(--secondary);
    --color-accent: var(--accent);
    --color-foreground: var(--foreground);
    --color-muted-foreground: var(--muted-foreground);
    --color-input: var(--input);
    --color-ring: var(--ring);
    --color-popover: var(--popover);
}

@theme {
    --animate-calendar-in-left: calendar-in-left 350ms cubic-bezier(0.25, 1, 0.5, 1) forwards;
    --animate-calendar-in-right: calendar-in-right 350ms cubic-bezier(0.25, 1, 0.5, 1) forwards;
    --animate-calendar-out-left: calendar-out-left 350ms cubic-bezier(0.25, 1, 0.5, 1) forwards;
    --animate-calendar-out-right: calendar-out-right 350ms cubic-bezier(0.25, 1, 0.5, 1) forwards;
    --animate-calendar-fade-in: calendar-fade-in 350ms cubic-bezier(0.25, 1, 0.5, 1) forwards;
    --animate-calendar-fade-out: calendar-fade-out 350ms cubic-bezier(0.25, 1, 0.5, 1) forwards;

    @keyframes calendar-in-left {
        from {
            transform: translateX(-100%);
        }
    }
    @keyframes calendar-in-right {
        from {
            transform: translateX(100%);
        }
    }
    @keyframes calendar-out-left {
        to {
            transform: translateX(-100%);
        }
    }
    @keyframes calendar-out-right {
        to {
            transform: translateX(100%);
        }
    }
    @keyframes calendar-fade-in {
        from {
            opacity: 0;
        }
    }
    @keyframes calendar-fade-out {
        to {
            opacity: 0;
        }
    }
}

:root {
    --foreground: #171717;
    --primary: var(--foreground);
    --primary-foreground: #f5f5f5;
    --secondary: #1717170d;
    --accent: #1717170d;
    --muted-foreground: #171717b0;
}

.dark {
    --foreground: #ececec;
    --primary-foreground: #111111;
    --secondary: #ececec12;
    --accent: #ececec12;
    --muted-foreground: #ecececa8;
}
```

## Differences from shadcn

| Topic        | shadcn                                    | Gantry                                            |
| ------------ | ----------------------------------------- | ------------------------------------------------- |
| Cells        | 28px, `rounded-md`, `p-2` around the grid | 40px round buttons, no padding, from Untitled     |
| Today        | `bg-muted` square                         | Tint, medium weight and a dot, from Untitled      |
| Range        | `bg-muted` band with square buttons       | Round solid ends over a band rounded at both ends |
| Weekdays     | Muted, `text-[0.8rem]`                    | Two letters, `text-sm font-medium`, from Untitled |
| Animation    | None                                      | Weeks slide and the caption fades, on by default  |
| Selected day | `data-selected-single`                    | `data-selected`                                   |
| Icons        | Lucide                                    | `@untitledui/icons`                               |

## Rules

- Do pair Calendar with a field or a Popover when space is tight.
- Do disable days that cannot be booked instead of rejecting them after.
- Do not show more than two months at once.

## Source

`components/ui/calendar.tsx`

```tsx
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from "@untitledui/icons";
import { cn } from "cn";
import { type ComponentProps, useEffect, useRef } from "react";
import { type DayButton, DayPicker, getDefaultClassNames, type Locale } from "react-day-picker";
import { Button, buttonVariants } from "@/components/ui/button";

function Calendar({
    className,
    classNames,
    showOutsideDays = true,
    captionLayout = "label",
    buttonVariant = "ghost",
    animate = true,
    locale,
    formatters,
    components,
    ...props
}: ComponentProps<typeof DayPicker> & {
    buttonVariant?: ComponentProps<typeof Button>["variant"];
}) {
    const defaultClassNames = getDefaultClassNames();

    return (
        <DayPicker
            showOutsideDays={showOutsideDays}
            animate={animate}
            className={cn(
                "group/calendar [--cell-size:--spacing(10)] rtl:**:[.rdp-button\\_next>svg]:rotate-180 rtl:**:[.rdp-button\\_previous>svg]:rotate-180",
                className,
            )}
            captionLayout={captionLayout}
            locale={locale}
            formatters={{
                formatMonthDropdown: (date) =>
                    date.toLocaleString(locale?.code, { month: "short" }),
                formatWeekdayName: (date) =>
                    date.toLocaleString(locale?.code, { weekday: "short" }).slice(0, 2),
                ...formatters,
            }}
            classNames={{
                root: cn("w-fit", defaultClassNames.root),
                months: cn("relative flex flex-col gap-4 md:flex-row", defaultClassNames.months),
                month: cn("flex w-full flex-col gap-3 overflow-hidden", defaultClassNames.month),
                nav: cn(
                    "pointer-events-none absolute inset-x-0 top-0 z-10 flex w-full items-center justify-between",
                    defaultClassNames.nav,
                ),
                button_previous: cn(
                    buttonVariants({ variant: buttonVariant }),
                    "pointer-events-auto size-8 p-0 select-none aria-disabled:opacity-50",
                    defaultClassNames.button_previous,
                ),
                button_next: cn(
                    buttonVariants({ variant: buttonVariant }),
                    "pointer-events-auto size-8 p-0 select-none aria-disabled:opacity-50",
                    defaultClassNames.button_next,
                ),
                month_caption: cn(
                    "flex h-8 w-full items-center justify-center px-8",
                    defaultClassNames.month_caption,
                ),
                dropdowns: cn(
                    "flex h-8 w-full items-center justify-center gap-1.5 text-sm font-medium",
                    defaultClassNames.dropdowns,
                ),
                dropdown_root: cn(
                    "relative rounded-md ring-1 ring-input ring-inset has-focus:ring-2 has-focus:ring-ring",
                    defaultClassNames.dropdown_root,
                ),
                dropdown: cn("absolute inset-0 bg-popover opacity-0", defaultClassNames.dropdown),
                caption_label: cn(
                    "text-sm font-medium text-foreground/80 select-none",
                    captionLayout !== "label" &&
                        "flex h-7 items-center gap-1 rounded-md ps-2 pe-1 [&>svg]:size-3.5 [&>svg]:text-foreground/40",
                    defaultClassNames.caption_label,
                ),
                month_grid: cn("w-full border-collapse", defaultClassNames.month_grid),
                weekdays: cn("flex", defaultClassNames.weekdays),
                weekday: cn(
                    "flex size-(--cell-size) items-center justify-center text-sm font-medium text-foreground/80 select-none",
                    defaultClassNames.weekday,
                ),
                week: cn("mt-1 flex w-full", defaultClassNames.week),
                week_number_header: cn(
                    "w-(--cell-size) select-none",
                    defaultClassNames.week_number_header,
                ),
                week_number: cn(
                    "text-xs text-muted-foreground select-none",
                    defaultClassNames.week_number,
                ),
                day: cn(
                    "group/day relative size-(--cell-size) p-0 text-center select-none",
                    defaultClassNames.day,
                ),
                range_start: cn("rounded-s-full bg-secondary", defaultClassNames.range_start),
                range_middle: cn("rounded-none bg-secondary", defaultClassNames.range_middle),
                range_end: cn("rounded-e-full bg-secondary", defaultClassNames.range_end),
                today: cn(defaultClassNames.today),
                outside: cn("opacity-50", defaultClassNames.outside),
                disabled: cn("opacity-50", defaultClassNames.disabled),
                hidden: cn("invisible", defaultClassNames.hidden),
                weeks_before_enter: "animate-calendar-in-left",
                weeks_before_exit: "animate-calendar-out-left",
                weeks_after_enter: "animate-calendar-in-right",
                weeks_after_exit: "animate-calendar-out-right",
                caption_before_enter: "animate-calendar-fade-in",
                caption_before_exit: "animate-calendar-fade-out",
                caption_after_enter: "animate-calendar-fade-in",
                caption_after_exit: "animate-calendar-fade-out",
                ...classNames,
            }}
            components={{
                Root: ({ className, rootRef, ...props }) => (
                    <div data-slot="calendar" ref={rootRef} className={cn(className)} {...props} />
                ),
                Chevron: ({ className, orientation, ...props }) => {
                    const Icon = {
                        left: ChevronLeft,
                        right: ChevronRight,
                        up: ChevronUp,
                        down: ChevronDown,
                    }[orientation ?? "right"];
                    return <Icon className={cn("size-5", className)} {...props} />;
                },
                DayButton: ({ ...props }) => <CalendarDayButton locale={locale} {...props} />,
                WeekNumber: ({ children, ...props }) => (
                    <td {...props}>
                        <div className="flex size-(--cell-size) items-center justify-center text-center">
                            {children}
                        </div>
                    </td>
                ),
                ...components,
            }}
            {...props}
        />
    );
}

function CalendarDayButton({
    className,
    day,
    modifiers,
    locale,
    ...props
}: ComponentProps<typeof DayButton> & { locale?: Partial<Locale> }) {
    const defaultClassNames = getDefaultClassNames();
    const ref = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (modifiers.focused) ref.current?.focus();
    }, [modifiers.focused]);

    return (
        <Button
            ref={ref}
            variant="ghost"
            size="icon"
            data-day={day.date.toLocaleDateString(locale?.code)}
            data-today={modifiers.today || undefined}
            data-selected={
                (modifiers.selected &&
                    !modifiers.range_start &&
                    !modifiers.range_end &&
                    !modifiers.range_middle) ||
                undefined
            }
            data-range-start={modifiers.range_start || undefined}
            data-range-end={modifiers.range_end || undefined}
            data-range-middle={modifiers.range_middle || undefined}
            className={cn(
                "relative isolate size-(--cell-size) rounded-full font-normal text-foreground/80 hover:bg-accent hover:text-foreground active:not-aria-[haspopup]:scale-100",
                "data-today:bg-secondary data-today:font-medium data-today:after:absolute data-today:after:bottom-1 data-today:after:left-1/2 data-today:after:size-1 data-today:after:-translate-x-1/2 data-today:after:rounded-full data-today:after:bg-primary",
                "data-range-middle:rounded-none data-range-middle:bg-transparent! data-range-middle:font-medium data-range-middle:text-foreground",
                "data-range-end:bg-primary! data-range-end:font-medium data-range-end:text-primary-foreground data-range-end:after:bg-primary-foreground! data-range-end:hover:bg-primary/90",
                "data-range-start:bg-primary! data-range-start:font-medium data-range-start:text-primary-foreground data-range-start:after:bg-primary-foreground! data-range-start:hover:bg-primary/90",
                "data-selected:bg-primary! data-selected:font-medium data-selected:text-primary-foreground data-selected:after:bg-primary-foreground! data-selected:hover:bg-primary/90",
                defaultClassNames.day,
                className,
            )}
            {...props}
        />
    );
}

export { Calendar, CalendarDayButton };
```

## Links

- Interactive page: `/components/calendar`
- React DayPicker: https://daypicker.dev
- shadcn Calendar: https://ui.shadcn.com/docs/components/base/calendar
