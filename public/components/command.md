---
title: Command
description: Searches and runs commands from one list. A shadcn-compatible Command with the Untitled UI look.
base: base
component: true
---

# Command

Searches and runs commands from one list. Gantry's Command keeps shadcn's nine parts, but runs on Base UI's Autocomplete instead of `cmdk`, so it needs no extra package. Its items share Gantry's list item shape with every menu, Select and Combobox, and its dialog matches the docs search.

## Quick reference

```tsx
import { Calendar, Settings01 } from "@untitledui/icons";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandSeparator,
    CommandShortcut,
} from "@/components/ui/command";

<Command className="w-80">
    <CommandInput placeholder="Type a command or search…" />
    <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
            <CommandItem onSelect={openCalendar}>
                <Calendar />
                Calendar
            </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
            <CommandItem onSelect={openSettings}>
                <Settings01 />
                Settings
                <CommandShortcut>⌘S</CommandShortcut>
            </CommandItem>
        </CommandGroup>
    </CommandList>
</Command>;
```

- Typing filters items by their text, or by `value` and `keywords` when given. Matching ignores case and accents.
- The first match is always highlighted. Arrow keys move, Enter runs `onSelect`.
- Groups with no matches hide, and separators hide while searching.
- `CommandEmpty` shows only when nothing matches.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/command
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/command.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add @base-ui/react @untitledui/icons cn
```

2. Add Gantry's Dialog and `list-item.ts`, which Command imports.

3. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

4. Save the source in the [Source](#source) section as `components/ui/command.tsx`.

5. Update the import paths to match your project.

## Usage

### As a dialog

```tsx
const [open, setOpen] = useState(false);

useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
        if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
            event.preventDefault();
            setOpen((wasOpen) => !wasOpen);
        }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
}, []);

<CommandDialog open={open} onOpenChange={setOpen}>
    <Command>
        <CommandInput placeholder="Type a command or search…" />
        <CommandList>…</CommandList>
    </Command>
</CommandDialog>;
```

### Keywords

```tsx
<CommandItem value="Billing" keywords={["invoice", "payment"]}>
    <CreditCard01 />
    Billing
</CommandItem>
```

### Custom filter

```tsx
<Command filter={(value, search) => value.toLowerCase().startsWith(search.toLowerCase())}>
    …
</Command>
```

### Filtering yourself

Pass `shouldFilter={false}` and render only the items you want, such as results from a server.

## API reference

### Command

Renders a `<div>` and accepts every native `<div>` attribute.

| Prop           | Type                                                              | Default | Description                                   |
| -------------- | ----------------------------------------------------------------- | ------- | --------------------------------------------- |
| `shouldFilter` | `boolean`                                                         | `true`  | Whether typing hides items that do not match. |
| `filter`       | `(value: string, search: string, keywords?: string[]) => boolean` | none    | Replaces the default contains match.          |
| `className`    | `string`                                                          | none    | Merged last, so its classes win conflicts.    |

### CommandDialog

Accepts every Dialog prop.

| Prop              | Type      | Default                            | Description                  |
| ----------------- | --------- | ---------------------------------- | ---------------------------- |
| `title`           | `string`  | `"Command Palette"`                | Screen reader title.         |
| `description`     | `string`  | `"Search for a command to run..."` | Screen reader description.   |
| `showCloseButton` | `boolean` | `false`                            | Shows Dialog's close button. |
| `className`       | `string`  | none                               | Set on the dialog content.   |

### CommandInput

Accepts every Base UI `Autocomplete.Input` prop and native `<input>` attribute, such as `placeholder`.

### CommandList

Accepts every Base UI `Autocomplete.List` prop. Scrolls past 288px.

### CommandGroup

Accepts every Base UI `Autocomplete.Group` prop.

| Prop      | Type        | Default | Description                    |
| --------- | ----------- | ------- | ------------------------------ |
| `heading` | `ReactNode` | none    | Label above the group's items. |

### CommandItem

Accepts every Base UI `Autocomplete.Item` prop except `value`.

| Prop       | Type                      | Default         | Description                                  |
| ---------- | ------------------------- | --------------- | -------------------------------------------- |
| `value`    | `string`                  | the item's text | What search matches and `onSelect` receives. |
| `keywords` | `string[]`                | none            | Extra words that match the item.             |
| `onSelect` | `(value: string) => void` | none            | Runs on click or Enter.                      |
| `disabled` | `boolean`                 | `false`         | Skips the item and dims it to 50%.           |

Set `data-checked="true"` on an item to show a check mark at its end.

### CommandSeparator

Accepts every native `<div>` attribute.

| Prop           | Type      | Default | Description                       |
| -------------- | --------- | ------- | --------------------------------- |
| `alwaysRender` | `boolean` | `false` | Keeps it visible while searching. |

### CommandEmpty, CommandShortcut

`CommandEmpty` accepts every native `<div>` attribute and `CommandShortcut` every `<span>` attribute.

### Attributes

| Attribute                       | Set on    | Effect                                   |
| ------------------------------- | --------- | ---------------------------------------- |
| `data-slot="command"`           | Root      | Set automatically.                       |
| `data-slot="command-dialog"`    | Dialog    | Set automatically.                       |
| `data-slot="command-input"`     | Input     | Set automatically.                       |
| `data-slot="command-list"`      | List      | Set automatically.                       |
| `data-slot="command-empty"`     | Empty     | Set automatically, with `role="status"`. |
| `data-slot="command-group"`     | Group     | Set automatically.                       |
| `data-slot="command-item"`      | Item      | Set automatically.                       |
| `data-highlighted`              | Item      | Present on the highlighted item.         |
| `data-slot="command-shortcut"`  | Shortcut  | Set automatically.                       |
| `data-slot="command-separator"` | Separator | Set automatically.                       |

## Variants

Command has no variants.

## Sizes

Command has one size. The input is 36px, and items are 28px, from Gantry's shared list item style.

## Anatomy

```text
CommandDialog (optional)
└── Command
    ├── CommandInput
    └── CommandList
        ├── CommandEmpty
        ├── CommandGroup
        │   └── CommandItem
        │       └── CommandShortcut (optional)
        └── CommandSeparator (optional)
```

## States

| State       | Look                                              |
| ----------- | ------------------------------------------------- |
| Highlighted | `bg-accent` and `text-foreground`.                |
| Input focus | 2px `ring-ring`.                                  |
| No matches  | `CommandEmpty` shows; groups and separators hide. |
| Disabled    | 50% opacity, skipped by the keyboard.             |

## Required tokens

```css
@theme inline {
    --color-background: var(--background);
    --color-foreground: var(--foreground);
    --color-muted-foreground: var(--muted-foreground);
    --color-popover: var(--popover);
    --color-popover-foreground: var(--popover-foreground);
    --color-border: var(--border);
    --color-input: var(--input);
    --color-accent: var(--accent);
    --color-primary: var(--primary);
    --color-ring: var(--ring);
}

:root {
    --foreground: #171717;
    --muted-foreground: #171717b0;
    --border: #1717171f;
    --input: color-mix(in srgb, var(--foreground) 18%, transparent);
    --accent: #1717170d;
    --primary: var(--foreground);
    --ring: var(--muted-foreground);
}

.dark {
    --foreground: #ececec;
    --muted-foreground: #ecececa8;
    --border: #ececec24;
}
```

## Differences from shadcn

| Topic        | shadcn                                   | Gantry                                                      |
| ------------ | ---------------------------------------- | ----------------------------------------------------------- |
| Primitive    | `cmdk`                                   | Base UI Autocomplete; no extra package                      |
| Ranking      | Fuzzy score, best match first            | Contains match, in written order                            |
| Selection    | `value` and `onValueChange` on the root  | Not supported; use `onSelect` on items                      |
| Search state | `value` and `onValueChange` on the input | Kept inside Command                                         |
| Root         | `bg-popover`, `p-1`, no edge             | `bg-popover`, `ring-border`, `shadow-lg`; plain in a dialog |
| Input        | Input Group                              | A ringed field, as the docs search                          |
| Items        | `rounded-sm`, `px-2 py-1.5`              | Gantry's shared list item, 28px                             |
| Dialog       | Centred a third down                     | 12vh from the top, as the docs search                       |
| Also absent  | `loop`, `vimBindings`, `Command.Loading` | Not supported                                               |

## Rules

- Do give every item an icon or none, never a mix in one group.
- Do set `value` when an item's text includes more than its name, such as a count.
- Do use CommandDialog for a palette opened from anywhere, and Combobox to pick a form value.
- Do not import icons from `lucide-react`.

## Source

`components/ui/command.tsx`

```tsx
import { Autocomplete as AutocompletePrimitive } from "@base-ui/react/autocomplete";
import { Check, SearchLg } from "@untitledui/icons";
import { cn } from "cn";
import {
    Children,
    type ComponentProps,
    createContext,
    isValidElement,
    type ReactNode,
    useContext,
    useMemo,
    useState,
} from "react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { listItemClassName, listLabelClassName } from "@/components/ui/list-item";

type CommandFilter = (value: string, search: string, keywords?: string[]) => boolean;

type CommandContextProps = {
    search: string;
    isMatch: (value: string, keywords?: string[]) => boolean;
};

const CommandContext = createContext<CommandContextProps | null>(null);

function useCommand() {
    const context = useContext(CommandContext);

    if (!context) {
        throw new Error("Command parts must be used within a <Command />");
    }

    return context;
}

// Reads the text of an item's children, as cmdk does, when it has no `value`.
function getNodeText(node: ReactNode): string {
    if (typeof node === "string" || typeof node === "number") return String(node);
    if (!isValidElement<{ children?: ReactNode }>(node)) return "";
    return Children.toArray(node.props.children).map(getNodeText).join("");
}

function Command({
    className,
    children,
    shouldFilter = true,
    filter,
    ...props
}: ComponentProps<"div"> & {
    shouldFilter?: boolean;
    filter?: CommandFilter;
}) {
    const [search, setSearch] = useState("");
    const { contains } = AutocompletePrimitive.useFilter({ sensitivity: "base" });
    const context = useMemo<CommandContextProps>(
        () => ({
            search,
            isMatch: (value, keywords) => {
                if (!shouldFilter || !search) return true;
                if (filter) return filter(value, search, keywords);
                return contains([value, ...(keywords ?? [])].join(" "), search);
            },
        }),
        [search, shouldFilter, filter, contains],
    );

    function handleSearchChange(
        nextSearch: string,
        { reason }: AutocompletePrimitive.Root.ChangeEventDetails,
    ) {
        if (reason === "item-press" || reason === "list-navigation") return;
        setSearch(nextSearch);
    }

    return (
        <CommandContext.Provider value={context}>
            <div
                data-slot="command"
                className={cn(
                    "flex size-full flex-col overflow-hidden rounded-xl bg-popover text-popover-foreground shadow-lg ring-1 ring-border in-data-[slot=dialog-content]:rounded-none in-data-[slot=dialog-content]:shadow-none in-data-[slot=dialog-content]:ring-0",
                    className,
                )}
                {...props}
            >
                <AutocompletePrimitive.Root
                    inline
                    open
                    mode="none"
                    autoHighlight="always"
                    keepHighlight
                    value={search}
                    onValueChange={handleSearchChange}
                >
                    {children}
                </AutocompletePrimitive.Root>
            </div>
        </CommandContext.Provider>
    );
}

function CommandDialog({
    title = "Command Palette",
    description = "Search for a command to run...",
    children,
    className,
    showCloseButton = false,
    ...props
}: Omit<ComponentProps<typeof Dialog>, "children"> & {
    title?: string;
    description?: string;
    className?: string;
    showCloseButton?: boolean;
    children: ReactNode;
}) {
    return (
        <Dialog {...props}>
            <DialogContent
                data-slot="command-dialog"
                className={cn(
                    "top-[12vh] max-w-lg translate-y-0 gap-0 overflow-hidden rounded-xl p-0",
                    className,
                )}
                showCloseButton={showCloseButton}
            >
                <DialogHeader className="sr-only">
                    <DialogTitle>{title}</DialogTitle>
                    <DialogDescription>{description}</DialogDescription>
                </DialogHeader>
                {children}
            </DialogContent>
        </Dialog>
    );
}

function CommandInput({ className, ...props }: AutocompletePrimitive.Input.Props) {
    return (
        <div data-slot="command-input-wrapper" className="p-2 pb-0">
            <label className="flex h-9 items-center gap-2 rounded-lg bg-background px-2.5 ring-1 ring-input transition-shadow duration-feedback ease-feedback ring-inset focus-within:ring-2 focus-within:ring-ring">
                <SearchLg className="size-4 shrink-0 text-foreground/40" />
                <AutocompletePrimitive.Input
                    data-slot="command-input"
                    className={cn(
                        "min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:font-normal placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
                        className,
                    )}
                    {...props}
                />
            </label>
        </div>
    );
}

function CommandList({ className, ...props }: AutocompletePrimitive.List.Props) {
    return (
        <AutocompletePrimitive.List
            data-slot="command-list"
            className={cn(
                "no-scrollbar max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto overscroll-contain p-1 outline-none",
                className,
            )}
            {...props}
        />
    );
}

function CommandEmpty({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="command-empty"
            role="status"
            className={cn(
                "hidden py-6 text-center text-sm font-normal text-muted-foreground in-[[data-slot=command-list]:not(:has([data-slot=command-item]))]:block",
                className,
            )}
            {...props}
        />
    );
}

function CommandGroup({
    className,
    heading,
    children,
    ...props
}: AutocompletePrimitive.Group.Props & { heading?: ReactNode }) {
    return (
        <AutocompletePrimitive.Group
            data-slot="command-group"
            className={cn("flex flex-col pb-1 not-has-data-[slot=command-item]:hidden", className)}
            {...props}
        >
            {heading && (
                <AutocompletePrimitive.GroupLabel
                    data-slot="command-group-heading"
                    className={cn(listLabelClassName, "pt-2")}
                >
                    {heading}
                </AutocompletePrimitive.GroupLabel>
            )}
            {children}
        </AutocompletePrimitive.Group>
    );
}

function CommandSeparator({
    className,
    alwaysRender = false,
    ...props
}: ComponentProps<"div"> & { alwaysRender?: boolean }) {
    const { search } = useCommand();

    if (search && !alwaysRender) {
        return null;
    }

    return (
        <div
            data-slot="command-separator"
            role="separator"
            className={cn("-mx-1 my-1 h-px bg-border", className)}
            {...props}
        />
    );
}

function CommandItem({
    className,
    children,
    value,
    keywords,
    onSelect,
    ...props
}: Omit<AutocompletePrimitive.Item.Props, "value" | "onSelect"> & {
    value?: string;
    keywords?: string[];
    onSelect?: (value: string) => void;
}) {
    const { isMatch } = useCommand();
    const itemValue = value ?? getNodeText(<>{children}</>);

    if (!isMatch(itemValue, keywords)) {
        return null;
    }

    return (
        <AutocompletePrimitive.Item
            data-slot="command-item"
            value={itemValue}
            onClick={() => onSelect?.(itemValue)}
            className={cn(
                listItemClassName,
                "group/command-item text-foreground/80 data-highlighted:text-foreground",
                className,
            )}
            {...props}
        >
            {children}
            <Check className="ms-auto stroke-[2.25px] text-primary opacity-0 group-has-data-[slot=command-shortcut]/command-item:hidden group-data-[checked=true]/command-item:opacity-100" />
        </AutocompletePrimitive.Item>
    );
}

function CommandShortcut({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="command-shortcut"
            className={cn(
                "ms-auto text-xs font-normal tracking-widest text-muted-foreground group-data-highlighted/command-item:text-foreground/80",
                className,
            )}
            {...props}
        />
    );
}

export {
    Command,
    CommandDialog,
    CommandInput,
    CommandList,
    CommandEmpty,
    CommandGroup,
    CommandItem,
    CommandShortcut,
    CommandSeparator,
};
```

## Links

- Interactive page: `/components/command`
- shadcn Command: https://ui.shadcn.com/docs/components/base/command
- Base UI Autocomplete: https://base-ui.com/react/components/autocomplete
