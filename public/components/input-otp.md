---
title: Input OTP
description: Takes a one-time code, one character per slot. A shadcn-compatible Input OTP with the Untitled UI look.
base: base
component: true
---

# Input OTP

Takes a one-time code, one character per slot. Gantry's Input OTP keeps shadcn's four parts on Base UI's OTP Field, so it needs no `input-otp` package, and takes Untitled UI's verification code input: separate square slots, a faint `0` placeholder, and a 2px ring on filled and focused slots.

## Quick reference

```tsx
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSeparator,
    InputOTPSlot,
} from "@/components/ui/input-otp";

<InputOTP maxLength={6} size="xl" aria-label="Verification code">
    <InputOTPGroup>
        <InputOTPSlot />
        <InputOTPSlot />
        <InputOTPSlot />
    </InputOTPGroup>
    <InputOTPSeparator />
    <InputOTPGroup>
        <InputOTPSlot />
        <InputOTPSlot />
        <InputOTPSlot />
    </InputOTPGroup>
</InputOTP>;
```

- `maxLength` is required and must equal the number of slots.
- Default size: `default`, 36px slots. `xl` to `3xl` are Untitled's large display slots.
- Each slot is a real `<input>`. Slots take their position from their order, so they need no `index`.
- Accepts digits only by default. Set `validationType` for letters.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/input-otp
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/input-otp.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add @base-ui/react @untitledui/icons class-variance-authority cn
```

2. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Save the source in the [Source](#source) section as `components/ui/input-otp.tsx`.

4. Update the import paths to match your project.

## Usage

### Four digits

```tsx
<InputOTP maxLength={4} size="2xl" aria-label="PIN">
    <InputOTPGroup>
        <InputOTPSlot />
        <InputOTPSlot />
        <InputOTPSlot />
        <InputOTPSlot />
    </InputOTPGroup>
</InputOTP>
```

### Controlled, with completion

```tsx
const [code, setCode] = useState("");

<InputOTP
    maxLength={6}
    value={code}
    onValueChange={setCode}
    onValueComplete={verifyCode}
    aria-label="Verification code"
>
    …
</InputOTP>;
```

### Letters and digits

```tsx
<InputOTP maxLength={6} validationType="alphanumeric" aria-label="Recovery code">
    …
</InputOTP>
```

### Invalid

Set `aria-invalid` on the root, or wrap it in Gantry's Field, which sets `data-invalid`.

```tsx
<InputOTP maxLength={6} aria-invalid aria-label="Verification code">
    …
</InputOTP>
```

### Without the placeholder

Slots show a faint `0` until focused, as Untitled's do. Pass `placeholder=""` to a slot to remove it.

## API reference

### InputOTP

Renders a `<div role="group">` and accepts every Base UI `OTPField.Root` prop except `length`.

| Prop              | Type                                                  | Default           | Description                                      |
| ----------------- | ----------------------------------------------------- | ----------------- | ------------------------------------------------ |
| `maxLength`       | `number`                                              | required          | The number of slots. Passed to Base UI `length`. |
| `size`            | `"default" \| "md" \| "lg" \| "xl" \| "2xl" \| "3xl"` | `"default"`       | Slot size, type size and gaps.                   |
| `value`           | `string`                                              | none              | The code. Use when controlled.                   |
| `defaultValue`    | `string`                                              | none              | The starting code when uncontrolled.             |
| `onValueChange`   | `(value: string, eventDetails) => void`               | none              | Fires on typing, deleting and paste.             |
| `onValueComplete` | `(value: string, eventDetails) => void`               | none              | Fires once every slot is filled.                 |
| `validationType`  | `"numeric" \| "alpha" \| "alphanumeric" \| "none"`    | `"numeric"`       | Which characters slots accept.                   |
| `normalizeValue`  | `(value: string) => string`                           | none              | Transforms input, such as to upper case.         |
| `mask`            | `boolean`                                             | `false`           | Hides entered characters.                        |
| `autoSubmit`      | `boolean`                                             | `false`           | Submits the owning form when complete.           |
| `autoComplete`    | `string`                                              | `"one-time-code"` | Lets the browser offer codes from messages.      |
| `name`            | `string`                                              | none              | Field name in form data.                         |
| `required`        | `boolean`                                             | `false`           | Requires a value before the form submits.        |
| `disabled`        | `boolean`                                             | `false`           | Ignores input and dims the field to 50%.         |
| `readOnly`        | `boolean`                                             | `false`           | Shows the code without allowing edits.           |
| `className`       | `string`                                              | none              | Merged last, so its classes win conflicts.       |

### InputOTPGroup

Accepts every native `<div>` attribute. Spaces its slots by the root's size.

### InputOTPSlot

Accepts every Base UI `OTPField.Input` prop and native `<input>` attribute.

| Prop          | Type     | Default | Description                              |
| ------------- | -------- | ------- | ---------------------------------------- |
| `placeholder` | `string` | `"0"`   | Shown while empty. Hidden while focused. |

### InputOTPSeparator

Accepts every native `<div>` attribute. Renders a minus icon with `role="separator"`.

### Attributes

| Attribute                         | Set on    | Effect                                 |
| --------------------------------- | --------- | -------------------------------------- |
| `data-slot="input-otp"`           | Root      | Set automatically, with `data-size`.   |
| `data-complete`                   | Root      | Present when every slot is filled.     |
| `data-disabled`                   | Root      | Present when disabled. Dims to 50%.    |
| `data-slot="input-otp-group"`     | Group     | Set automatically.                     |
| `data-slot="input-otp-slot"`      | Slot      | Set automatically.                     |
| `data-filled`                     | Slot      | Present when the slot has a character. |
| `data-slot="input-otp-separator"` | Separator | Set automatically.                     |

## Variants

Input OTP has no variants. Its look comes from its state.

## Sizes

| Size      | Slot | Type | Corners | Gap  | Separator icon |
| --------- | ---- | ---- | ------- | ---- | -------------- |
| `default` | 36px | 14px | 8px     | 6px  | 16px           |
| `md`      | 40px | 16px | 8px     | 8px  | 20px           |
| `lg`      | 44px | 16px | 8px     | 8px  | 20px           |
| `xl`      | 64px | 48px | 12px    | 8px  | 24px           |
| `2xl`     | 80px | 48px | 12px    | 12px | 32px           |
| `3xl`     | 96px | 60px | 12px    | 12px | 32px           |

Slots are square and shrink together when their container is narrower than the field, so six large slots still fit a phone.

## Anatomy

```text
InputOTP
├── InputOTPGroup
│   └── InputOTPSlot (one per character)
├── InputOTPSeparator (optional)
└── InputOTPGroup (optional)
    └── InputOTPSlot
```

## States

| State    | Look                                                              |
| -------- | ----------------------------------------------------------------- |
| Empty    | `bg-card`, 1px `ring-input`, faint `0` at `text-foreground/20`.   |
| Focus    | 2px `ring-primary` and a 2px `outline-ring` offset 2px; no `0`.   |
| Filled   | 2px `ring-primary`, `text-foreground`.                            |
| Invalid  | `ring-destructive/40` and `text-destructive`; filled slots solid. |
| Disabled | Root at 50% opacity, `cursor-not-allowed`.                        |

Ring changes take 100ms, linear.

## Required tokens

```css
@theme inline {
    --color-foreground: var(--foreground);
    --color-card: var(--card);
    --color-input: var(--input);
    --color-primary: var(--primary);
    --color-ring: var(--ring);
    --color-destructive: var(--destructive);
}

:root {
    --foreground: #171717;
    --card: #fbfbfb;
    --input: color-mix(in srgb, var(--foreground) 18%, transparent);
    --primary: var(--foreground);
    --ring: var(--muted-foreground);
    --destructive: oklch(0.577 0.245 27.325);
}

.dark {
    --foreground: #ececec;
    --card: #1a1a1a;
    --destructive: oklch(0.704 0.191 22.216);
}
```

## Differences from shadcn

| Topic         | shadcn                                         | Gantry                                          |
| ------------- | ---------------------------------------------- | ----------------------------------------------- |
| Primitive     | `input-otp`, one hidden input under fake slots | Base UI OTP Field, one real `<input>` per slot  |
| Slot position | `index` prop on each slot                      | Order of the slots; no `index`                  |
| Container     | `containerClassName` prop                      | `className` on the root, which is the container |
| Look          | Joined slots sharing borders                   | Separate square slots with gaps, as Untitled's  |
| Sizes         | One                                            | `default`, `md`, `lg`, `xl`, `2xl` and `3xl`    |
| Placeholder   | None                                           | A faint `0`, as Untitled's                      |
| Caret         | A drawn fake caret                             | The native caret in `caret-foreground`          |
| Separator     | A minus icon                                   | An Untitled minus icon, sized to the slots      |

## Rules

- Do give the root an `aria-label` or a visible label.
- Do render exactly `maxLength` slots.
- Do use `onValueComplete` to verify, not a check inside `onValueChange`.
- Do not use Input OTP for passwords. Use Input with `type="password"`.
- Do not import icons from `lucide-react`.

## Source

`components/ui/input-otp.tsx`

```tsx
import { OTPField as OTPFieldPrimitive } from "@base-ui/react/otp-field";
import { Minus } from "@untitledui/icons";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { type ComponentProps, createContext, useContext } from "react";

type InputOTPSize = NonNullable<VariantProps<typeof inputOTPSlotVariants>["size"]>;

const InputOTPSizeContext = createContext<InputOTPSize>("default");

const inputOTPGapVariants = cva("flex items-center", {
    variants: {
        size: {
            default: "gap-1.5",
            md: "gap-2",
            lg: "gap-2",
            xl: "gap-2",
            "2xl": "gap-3",
            "3xl": "gap-3",
        },
    },
    defaultVariants: {
        size: "default",
    },
});

const inputOTPSlotVariants = cva(
    "aspect-square min-w-0 shrink rounded-lg bg-card p-0 text-center leading-none font-medium text-foreground caret-foreground shadow-xs ring-1 ring-input transition-[box-shadow,color] duration-feedback ease-feedback ring-inset group-aria-invalid/input-otp:text-destructive group-aria-invalid/input-otp:ring-destructive/40 placeholder:text-foreground/20 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring group-aria-invalid/input-otp:focus-visible:ring-destructive group-aria-invalid/input-otp:focus-visible:outline-destructive/40 focus-visible:placeholder:text-transparent disabled:cursor-not-allowed data-filled:ring-2 data-filled:ring-primary group-aria-invalid/input-otp:data-filled:ring-destructive",
    {
        variants: {
            size: {
                default: "w-9 text-sm",
                md: "w-10 text-base",
                lg: "w-11 text-base",
                xl: "w-16 rounded-xl text-5xl tracking-tight",
                "2xl": "w-20 rounded-xl text-5xl tracking-tight",
                "3xl": "w-24 rounded-xl text-6xl tracking-tight",
            },
        },
        defaultVariants: {
            size: "default",
        },
    },
);

const inputOTPSeparatorVariants = cva("flex shrink-0 items-center text-foreground/25", {
    variants: {
        size: {
            default: "[&_svg]:size-4",
            md: "[&_svg]:size-5",
            lg: "[&_svg]:size-5",
            xl: "[&_svg]:size-6",
            "2xl": "[&_svg]:size-8",
            "3xl": "[&_svg]:size-8",
        },
    },
    defaultVariants: {
        size: "default",
    },
});

function InputOTP({
    className,
    maxLength,
    size = "default",
    ...props
}: Omit<OTPFieldPrimitive.Root.Props, "length"> & {
    maxLength: number;
    size?: InputOTPSize;
}) {
    return (
        <InputOTPSizeContext.Provider value={size}>
            <OTPFieldPrimitive.Root
                data-slot="input-otp"
                data-size={size}
                length={maxLength}
                className={cn(
                    "group/input-otp max-w-full data-disabled:opacity-50",
                    inputOTPGapVariants({ size }),
                    className,
                )}
                {...props}
            />
        </InputOTPSizeContext.Provider>
    );
}

function InputOTPGroup({ className, ...props }: ComponentProps<"div">) {
    const size = useContext(InputOTPSizeContext);

    return (
        <div
            data-slot="input-otp-group"
            className={cn("min-w-0", inputOTPGapVariants({ size }), className)}
            {...props}
        />
    );
}

function InputOTPSlot({ className, placeholder = "0", ...props }: OTPFieldPrimitive.Input.Props) {
    const size = useContext(InputOTPSizeContext);

    return (
        <OTPFieldPrimitive.Input
            data-slot="input-otp-slot"
            placeholder={placeholder}
            className={cn(inputOTPSlotVariants({ size }), className)}
            {...props}
        />
    );
}

function InputOTPSeparator({ className, ...props }: ComponentProps<"div">) {
    const size = useContext(InputOTPSizeContext);

    return (
        <div
            data-slot="input-otp-separator"
            role="separator"
            className={cn(inputOTPSeparatorVariants({ size }), className)}
            {...props}
        >
            <Minus />
        </div>
    );
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator, inputOTPSlotVariants };
```

## Links

- Interactive page: `/components/input-otp`
- shadcn Input OTP: https://ui.shadcn.com/docs/components/base/input-otp
- Base UI OTP Field: https://base-ui.com/react/components/otp-field
