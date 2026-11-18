---
title: Switch
description: Applies a setting straight away. A shadcn-compatible Switch with the Untitled UI look.
base: base
component: true
---

# Switch

Applies a setting straight away. Gantry's Switch keeps shadcn's `Switch` export, built on Base UI, and applies the Untitled UI toggle style in a monochrome theme.

## Quick reference

```tsx
import { Switch } from "@/components/ui/switch";

<Switch defaultChecked aria-label="Notifications" />;
```

- Default size: `default`, which is 36px by 20px.
- Renders a `<span role="switch">` beside a hidden `<input>`.
- `onCheckedChange` receives a boolean. `onChange` is not supported.
- Every switch needs a visible label or an `aria-label`.
- There is no `switchVariants` export. Sizes are set through `data-size`.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/switch
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/switch.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add @base-ui/react cn
```

2. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Save the source in the [Source](#source) section as `components/ui/switch.tsx`.

4. Update the import paths to match your project.

## Usage

### Sizes

```tsx
<Switch aria-label="Default" />
<Switch size="md" aria-label="Medium" />
```

### With a label

`id` is applied to the hidden input, so a `<label>` can point to it.

```tsx
<div className="flex items-center gap-2">
    <Switch id="updates" />
    <label htmlFor="updates" className="text-sm font-medium">
        Product updates
    </label>
</div>
```

### Controlled

```tsx
const [enabled, setEnabled] = useState(false);

<Switch checked={enabled} onCheckedChange={setEnabled} aria-label="Notifications" />;
```

### Forms

An on switch submits `value`, or `on` when `value` is not set. An off switch submits nothing unless `uncheckedValue` is set.

```tsx
<Switch name="marketing" value="yes" uncheckedValue="no" aria-label="Marketing" />
```

### Disabled

```tsx
<Switch disabled defaultChecked aria-label="Unavailable" />
```

## API reference

### Switch

Accepts every prop of Base UI's `Switch.Root`.

| Prop              | Type                                  | Default     | Description                                        |
| ----------------- | ------------------------------------- | ----------- | -------------------------------------------------- |
| `size`            | `"default" \| "md"`                   | `"default"` | Track and thumb size.                              |
| `className`       | `string`                              | none        | Merged last, so its classes win conflicts.         |
| `checked`         | `boolean`                             | none        | Controlled state.                                  |
| `defaultChecked`  | `boolean`                             | `false`     | Initial uncontrolled state.                        |
| `onCheckedChange` | `(checked: boolean, details) => void` | none        | Called when the switch turns on or off.            |
| `disabled`        | `boolean`                             | `false`     | Dims the switch and ignores interaction.           |
| `readOnly`        | `boolean`                             | `false`     | Blocks changes but keeps the switch focusable.     |
| `required`        | `boolean`                             | `false`     | Must be on before the form submits.                |
| `name`            | `string`                              | none        | Field name when the form submits.                  |
| `value`           | `string`                              | `"on"`      | Submitted when on.                                 |
| `uncheckedValue`  | `string`                              | none        | Submitted when off.                                |
| `form`            | `string`                              | none        | Owning form, when rendered outside it.             |
| `id`              | `string`                              | none        | Applied to the hidden input.                       |
| `inputRef`        | `Ref<HTMLInputElement>`               | none        | Ref to the hidden input.                           |
| `render`          | `ReactElement \| function`            | none        | Replaces the rendered root element.                |
| `nativeButton`    | `boolean`                             | `false`     | Set to `true` when `render` produces a `<button>`. |

### Attributes

| Attribute                  | Set on | Effect                                                     |
| -------------------------- | ------ | ---------------------------------------------------------- |
| `data-slot="switch"`       | Root   | Set automatically. Use it to target switches from parents. |
| `data-slot="switch-thumb"` | Thumb  | Set automatically.                                         |
| `data-size`                | Root   | Set automatically from `size`.                             |
| `data-checked`             | Both   | Present when on.                                           |
| `data-unchecked`           | Both   | Present when off.                                          |
| `data-disabled`            | Both   | Present when disabled.                                     |
| `data-readonly`            | Both   | Present when read-only.                                    |
| `data-required`            | Both   | Present when required.                                     |

## Sizes

| Size      | Track     | Thumb | Thumb travel |
| --------- | --------- | ----- | ------------ |
| `default` | 36 x 20px | 16px  | 16px         |
| `md`      | 44 x 24px | 20px  | 20px         |

The track has 2px of padding. An invisible pseudo-element extends the hit area by 12px on each side and 8px above and below.

## Anatomy

| Part       | Value                                         | Purpose    |
| ---------- | --------------------------------------------- | ---------- |
| Track, off | `bg-foreground/10`, 0.5px inset `ring-border` | Off state. |
| Track, on  | `bg-primary`                                  | On state.  |
| Thumb, off | `bg-white`, `shadow-sm`                       | Handle.    |
| Thumb, on  | `bg-primary-foreground`, `shadow-sm`          | Handle.    |

## States

| State    | Treatment                                     |
| -------- | --------------------------------------------- |
| Hover    | Off: `bg-foreground/15`. On: `bg-primary/90`. |
| On       | Track fills and the thumb slides, 150ms.      |
| Focus    | 2px outline, 2px offset, `outline-ring`.      |
| Disabled | 50% opacity.                                  |
| RTL      | The thumb travels in the opposite direction.  |

## Required tokens

Switch reads these CSS variables. The values are Gantry's theme.

```css
@theme inline {
    --color-foreground: var(--foreground);
    --color-primary: var(--primary);
    --color-primary-foreground: var(--primary-foreground);
    --color-border: var(--border);
    --color-ring: var(--ring);
}

:root {
    --background: #f5f5f5;
    --foreground: #171717;
    --border: #1717171f;
    --muted-foreground: #171717b0;
    --primary: var(--foreground);
    --primary-foreground: var(--background);
    --ring: var(--muted-foreground);
}

.dark {
    --background: #111111;
    --foreground: #ececec;
    --border: #ececec24;
    --muted-foreground: #ecececa8;
}
```

## Differences from shadcn

| Topic | shadcn          | Gantry                                |
| ----- | --------------- | ------------------------------------- |
| Sizes | `sm`, `default` | `default`, `md`. `sm` does not exist. |
| Focus | Ring            | 2px outline with a 2px offset         |

## Rules

- Do give every switch a visible label or an `aria-label`.
- Do use `Switch` only when the change applies straight away.
- Do use `Checkbox` when the choice is saved with a form submit.
- Do not use `onChange`. Use `onCheckedChange`.
- Do not pass `size="sm"`. It does not exist.
- Do not put text inside the switch.

## Source

`components/ui/switch.tsx`

```tsx
import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cn } from "cn";

type SwitchProps = SwitchPrimitive.Root.Props & {
    size?: "default" | "md";
};

function Switch({ className, size = "default", ...props }: SwitchProps) {
    return (
        <SwitchPrimitive.Root
            data-slot="switch"
            data-size={size}
            className={cn(
                "group/switch peer relative inline-flex shrink-0 cursor-pointer items-center rounded-full bg-foreground/10 p-0.5 ring-[0.5px] ring-border transition-colors duration-quick ease-feedback ring-inset after:absolute after:-inset-x-3 after:-inset-y-2 hover:bg-foreground/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-[size=default]:h-5 data-[size=default]:w-9 data-[size=md]:h-6 data-[size=md]:w-11 data-checked:bg-primary data-checked:ring-transparent data-checked:hover:bg-primary/90 data-disabled:cursor-not-allowed data-disabled:opacity-50",
                className,
            )}
            {...props}
        >
            <SwitchPrimitive.Thumb
                data-slot="switch-thumb"
                className="pointer-events-none block size-4 rounded-full bg-white shadow-sm transition-[translate,background-color] duration-quick ease-move group-data-[size=md]/switch:size-5 data-checked:translate-x-4 data-checked:bg-primary-foreground group-data-[size=md]/switch:data-checked:translate-x-5 rtl:data-checked:-translate-x-4 rtl:group-data-[size=md]/switch:data-checked:-translate-x-5"
            />
        </SwitchPrimitive.Root>
    );
}

export { Switch };
```

## Links

- Interactive page: `/components/switch`
- Base UI Switch: https://base-ui.com/react/components/switch
- shadcn Switch: https://ui.shadcn.com/docs/components/base/switch
