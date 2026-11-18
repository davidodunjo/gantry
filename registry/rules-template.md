# Rules

Short and by component. `bun run check` enforces what it can; this file holds the rest. Add to it with the `encoding-taste` skill, never by memory of a chat.

## Surfaces

- Page: `bg-background`. Raised: `bg-card` with `ring-1 ring-input ring-inset shadow-skeuomorphic`. Hover on a card: `bg-card-hover`; pressed or selected: `bg-card-active`.
- Separate with rings, not borders. Never put a card inside a card.
- Overlays use `bg-scrim`.

## Type

- Body `text-sm` or `text-base`; titles `text-lg` to `text-3xl` with `font-medium`. Headings that should carry the direction use `font-heading`.
- Never `font-semibold` or `font-bold`. Muted text (`text-muted-foreground`) is for metadata only.

## Button

- Use `<Button>`. Variants: `default` (one main action per view), `outline`, `secondary`, `ghost`, `destructive`, `link`. Sizes: `xs`, `default`, `md`, `lg`, `xl`, `icon-*`.
- Icons beside text take `data-icon="inline-start"` or `"inline-end"`. Icon-only buttons get a `Tooltip`, never `title`.
- Press depth comes from `scale-press`; never set a scale by hand.

## Inputs

- Use `<Input>`, `<Textarea>`, `<Select>`, `<Combobox>`, `<Checkbox>`, `<Switch>`, `<RadioGroup>`, wrapped in `<Field>` with a `<FieldLabel>`.

## Motion

- Arrivals: `<Motion preset="enter">` (or `pop` for small popups, `stream` for streamed text, `reveal` with `reveal-item` children for lists).
- State feedback in CSS: `transition-colors duration-feedback ease-feedback`.
- Anything else: `useMotionTransition(name)` with a name from `src/design/motion.ts`. Add a preset there rather than inlining a transition.

## Sound

- `playSound(name)` with a name from `src/design/sound.ts`, only for the person's own actions, never on load. Sound must stay optional.

## Icons

- Only `@untitledui/icons`.
