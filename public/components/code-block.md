---
title: Code Block
description: Shows code in a frame that scrolls and copies. A shadcn-compatible Code Block with the Untitled UI look.
base: base
component: true
---

# Code Block

Shows code in a frame that scrolls and copies. Gantry's Code Block keeps shadcn's eight parts and dresses them as Gantry's own code surfaces: the playground's code view and its copy button, on Card's soft surface.

## Quick reference

```tsx
import { FileCode01 } from "@untitledui/icons";
import {
    CodeBlock,
    CodeBlockActions,
    CodeBlockContent,
    CodeBlockCopyButton,
    CodeBlockHeader,
    CodeBlockTitle,
} from "@/components/ui/code-block";

<CodeBlock>
    <CodeBlockHeader>
        <CodeBlockTitle>
            <FileCode01 />
            components.json
        </CodeBlockTitle>
        <CodeBlockActions>
            <CodeBlockCopyButton value={code} />
        </CodeBlockActions>
    </CodeBlockHeader>
    <CodeBlockContent>{code}</CodeBlockContent>
</CodeBlock>;
```

- Default variant: `default`. `destructive` is for error output.
- Default size: `default`, 13px code. `md` is 14px.
- `CodeBlockContent` renders a focusable `<pre dir="ltr">` that scrolls on its own, so long lines never widen the page.
- There is no syntax highlighting. Pass highlighted nodes as children if you need it.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/code-block
```

The `@gantry` registry is not published yet, so this command does not work today. Use the manual steps.

### Manual

1. Install the dependencies.

```bash
bun add class-variance-authority cn motion @untitledui/icons @base-ui/react
```

2. Add Gantry's Button, which the copy button renders.

3. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS, and import `shadcn/tailwind.css` for the `no-scrollbar` and `scroll-fade-*` utilities.

4. Save the source in the [Source](#source) section as `components/ui/code-block.tsx`.

5. Update the import paths to match your project.

## Usage

### Without a header

`CodeBlockActions` placed directly inside `CodeBlock` floats in the top-right corner. It fades in on hover and focus, and stays visible on touch screens.

```tsx
<CodeBlock>
    <CodeBlockActions>
        <CodeBlockCopyButton value={code} />
    </CodeBlockActions>
    <CodeBlockContent>{code}</CodeBlockContent>
</CodeBlock>
```

### Line numbers and wrapping

`lineNumbers` splits a string child into numbered lines. `startLine` sets the first number. `wrap` wraps long lines instead of scrolling.

```tsx
<CodeBlockContent lineNumbers startLine={12} wrap>
    {code}
</CodeBlockContent>
```

### Diff and highlighted lines

Pass `CodeBlockLine` children to mark lines. `added` and `removed` draw a `+` or `−` in the gutter.

```tsx
<CodeBlockContent>
    <CodeBlockLine variant="removed">bun add lucide-react</CodeBlockLine>
    <CodeBlockLine variant="added">bun add @untitledui/icons</CodeBlockLine>
    <CodeBlockLine variant="highlighted">bun run dev</CodeBlockLine>
</CodeBlockContent>
```

### Error output

```tsx
<CodeBlock variant="destructive">
    <CodeBlockHeader>
        <CodeBlockTitle>
            <AlertCircle />
            Build failed
        </CodeBlockTitle>
    </CodeBlockHeader>
    <CodeBlockContent>{log}</CodeBlockContent>
</CodeBlock>
```

### With a footer

```tsx
<CodeBlock>
    <CodeBlockContent>{code}</CodeBlockContent>
    <CodeBlockFooter>Generated 2 minutes ago</CodeBlockFooter>
</CodeBlock>
```

## API reference

### CodeBlock

Accepts every native `<div>` attribute.

| Prop        | Type                         | Default     | Description                                |
| ----------- | ---------------------------- | ----------- | ------------------------------------------ |
| `variant`   | `"default" \| "destructive"` | `"default"` | Ring and text colour.                      |
| `size`      | `"default" \| "md"`          | `"default"` | Type size and padding.                     |
| `className` | `string`                     | none        | Merged last, so its classes win conflicts. |

### CodeBlockContent

Accepts every native `<pre>` attribute.

| Prop          | Type        | Default | Description                                                  |
| ------------- | ----------- | ------- | ------------------------------------------------------------ |
| `lineNumbers` | `boolean`   | `false` | Numbers each line. Splits a string child into lines.         |
| `startLine`   | `number`    | `1`     | The first line number.                                       |
| `wrap`        | `boolean`   | `false` | Wraps long lines instead of scrolling sideways.              |
| `children`    | `ReactNode` | none    | A string, or `CodeBlockLine` elements for per-line variants. |

### CodeBlockLine

Accepts every native `<span>` attribute.

| Prop      | Type                                                 | Default     | Description            |
| --------- | ---------------------------------------------------- | ----------- | ---------------------- |
| `variant` | `"default" \| "added" \| "removed" \| "highlighted"` | `"default"` | Background and gutter. |

### CodeBlockCopyButton

Accepts every Gantry `Button` prop.

| Prop      | Type           | Default     | Description                        |
| --------- | -------------- | ----------- | ---------------------------------- |
| `value`   | `string`       | required    | The text written to the clipboard. |
| `variant` | Button variant | `"ghost"`   | Button style.                      |
| `size`    | Button size    | `"icon-xs"` | Button size.                       |

### CodeBlockHeader, CodeBlockTitle, CodeBlockActions, CodeBlockFooter

Each accepts every native `<div>` attribute.

### Attributes

| Attribute                             | Set on      | Effect                                                    |
| ------------------------------------- | ----------- | --------------------------------------------------------- |
| `data-slot="code-block"`              | Root        | Set automatically.                                        |
| `data-variant`, `data-size`           | Root        | Set automatically from `variant` and `size`.              |
| `data-slot="code-block-header"`       | Header      | Set automatically. Tightens the content's top padding.    |
| `data-slot="code-block-title"`        | Title       | Set automatically.                                        |
| `data-slot="code-block-actions"`      | Actions     | Set automatically. Floats when a direct child of root.    |
| `data-slot="code-block-copy-button"`  | Copy button | Set automatically.                                        |
| `data-copied`                         | Copy button | Present for 2 seconds after a copy.                       |
| `data-slot="code-block-content"`      | `<pre>`     | Set automatically.                                        |
| `data-wrap`, `data-numbered`          | `<pre>`     | Set from `wrap` and `lineNumbers`.                        |
| `data-slot="code-block-code"`         | `<code>`    | Set automatically.                                        |
| `data-slot="code-block-line"`         | Line        | Set automatically, with `data-variant`.                   |
| `data-slot="code-block-line-content"` | Line text   | Set automatically.                                        |
| `data-slot="code-block-footer"`       | Footer      | Set automatically. Tightens the content's bottom padding. |

## Variants

| Variant       | Use for                        | Ring                  | Text                 |
| ------------- | ------------------------------ | --------------------- | -------------------- |
| `default`     | Code, config and commands.     | `ring-border`         | `text-foreground/80` |
| `destructive` | Error output and stack traces. | `ring-destructive/30` | `text-destructive`   |

| Line variant  | Background          | Gutter           |
| ------------- | ------------------- | ---------------- |
| `default`     | none                | none             |
| `highlighted` | `bg-accent`         | none             |
| `added`       | `bg-accent`         | `+`, muted       |
| `removed`     | `bg-destructive/10` | `−`, destructive |

## Sizes

| Size      | Code      | Line height | Padding      |
| --------- | --------- | ----------- | ------------ |
| `default` | 13px mono | 20px        | 16px by 14px |
| `md`      | 14px mono | 24px        | 20px by 16px |

Corners are 12px at both sizes. The title stays 14px sans, and the footer is 12px, or 14px at `md`.

## Anatomy

```text
CodeBlock
├── CodeBlockHeader (optional)
│   ├── CodeBlockTitle
│   └── CodeBlockActions
│       └── CodeBlockCopyButton
├── CodeBlockActions (optional, floats when a direct child)
├── CodeBlockContent (pre)
│   └── code
│       └── CodeBlockLine (optional, one per line)
└── CodeBlockFooter (optional)
```

## States

| State         | Look                                                                                       |
| ------------- | ------------------------------------------------------------------------------------------ |
| Content focus | The root ring grows to 2px `ring-ring`. Arrow keys scroll the code.                        |
| Overflow      | The edges fade where more code is hidden. The scrollbar is hidden.                         |
| Hover         | Floating actions fade in over 100ms.                                                       |
| Copied        | The copy icon swaps to a check with Motion for 2 seconds, and a live region says "Copied". |

## Required tokens

```css
@theme inline {
    --color-foreground: var(--foreground);
    --color-muted-foreground: var(--muted-foreground);
    --color-card: var(--card);
    --color-border: var(--border);
    --color-accent: var(--accent);
    --color-ring: var(--ring);
    --color-destructive: var(--destructive);
}

:root {
    --foreground: #171717;
    --muted-foreground: #171717b0;
    --card: #fbfbfb;
    --border: #1717171f;
    --accent: #1717170d;
    --ring: var(--muted-foreground);
    --destructive: oklch(0.577 0.245 27.325);
}

.dark {
    --foreground: #ececec;
    --muted-foreground: #ecececa8;
    --card: #1a1a1a;
    --border: #ececec24;
    --accent: #ececec12;
    --destructive: oklch(0.704 0.191 22.216);
}
```

## Differences from shadcn

| Topic         | shadcn                     | Gantry                                             |
| ------------- | -------------------------- | -------------------------------------------------- |
| Sizes         | `default` and smaller `sm` | `default` (13px) and larger `md` (14px)            |
| Surface       | Bordered, 8px corners      | Inset ring on `bg-card`, 12px corners, `shadow-xs` |
| Focus         | 3px translucent ring       | 2px `ring-ring`, as Gantry's fields                |
| Scrollbar     | Thin scrollbar             | Hidden, with the edge fade only                    |
| Copy feedback | Icon swap                  | Motion scale and fade between icons                |
| Exports       | Eight parts                | The same eight, plus `codeBlockVariants`           |
| Icons         | `lucide-react`             | `@untitledui/icons`                                |

## Rules

- Do pass the same string to `CodeBlockCopyButton` and `CodeBlockContent`.
- Do pass a string child when you use `lineNumbers`. Elements are rendered as given.
- Do keep a code block inside a width-limited parent. It never widens the page, but it fills its parent.
- Do not use `destructive` for anything but errors.
- Do not import icons from `lucide-react`.

## Source

`components/ui/code-block.tsx`

```tsx
import { Check, Copy01 } from "@untitledui/icons";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { AnimatePresence, motion } from "motion/react";
import { type ComponentProps, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const codeBlockVariants = cva(
    "group/code-block relative flex w-full min-w-0 flex-col overflow-hidden rounded-xl bg-card text-[13px] shadow-xs ring-1 transition-[box-shadow] duration-100 ease-linear ring-inset has-[>[data-slot=code-block-content]:focus-visible]:ring-2 has-[>[data-slot=code-block-content]:focus-visible]:ring-ring data-[size=md]:text-sm",
    {
        variants: {
            variant: {
                default: "text-foreground/80 ring-border",
                destructive: "text-destructive ring-destructive/30",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    },
);

function CodeBlock({
    className,
    variant = "default",
    size = "default",
    ...props
}: ComponentProps<"div"> & VariantProps<typeof codeBlockVariants> & { size?: "default" | "md" }) {
    return (
        <div
            data-slot="code-block"
            data-variant={variant}
            data-size={size}
            className={cn(codeBlockVariants({ variant }), className)}
            {...props}
        />
    );
}

function CodeBlockHeader({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="code-block-header"
            className={cn(
                "flex min-w-0 shrink-0 items-center gap-2 px-4 pt-3 text-muted-foreground group-data-[size=md]/code-block:px-5 group-data-[size=md]/code-block:pt-3.5 group-data-[variant=destructive]/code-block:text-destructive *:has-[>[data-slot=code-block-title]]:min-w-0",
                className,
            )}
            {...props}
        />
    );
}

function CodeBlockTitle({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="code-block-title"
            className={cn(
                "min-w-0 truncate font-sans text-sm font-medium text-foreground/80 group-data-[variant=destructive]/code-block:text-destructive [&_svg]:pointer-events-none [&_svg]:inline-block [&_svg]:align-middle [&_svg:not([class*='size-'])]:size-4 *:[svg]:me-1.5 *:[svg]:text-foreground/40 group-data-[variant=destructive]/code-block:*:[svg]:text-destructive",
                className,
            )}
            {...props}
        />
    );
}

function CodeBlockActions({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="code-block-actions"
            className={cn(
                "-my-1.5 ms-auto -me-2 flex shrink-0 items-center gap-1 [[data-slot=code-block]>&]:absolute [[data-slot=code-block]>&]:end-2 [[data-slot=code-block]>&]:top-2 [[data-slot=code-block]>&]:z-10 [[data-slot=code-block]>&]:m-0 [[data-slot=code-block]>&]:opacity-0 [[data-slot=code-block]>&]:transition-opacity [[data-slot=code-block]>&]:duration-100 [[data-slot=code-block]>&]:ease-linear [[data-slot=code-block]>&]:group-focus-within/code-block:opacity-100 [[data-slot=code-block]>&]:group-hover/code-block:opacity-100 [[data-slot=code-block]>&]:pointer-coarse:opacity-100 [[data-slot=code-block]>&]:*:[button]:bg-card [[data-slot=code-block]>&]:*:[button]:shadow-xs [[data-slot=code-block]>&]:*:[button]:ring-1 [[data-slot=code-block]>&]:*:[button]:ring-border [[data-slot=code-block]>&]:*:[button]:ring-inset [[data-slot=code-block]>&]:*:[button]:hover:bg-[color-mix(in_srgb,var(--card),var(--foreground)_4%)]",
                className,
            )}
            {...props}
        />
    );
}

function CodeBlockCopyButton({
    value,
    variant = "ghost",
    size = "icon-xs",
    className,
    onClick,
    ...props
}: ComponentProps<typeof Button> & { value: string }) {
    const [isCopied, setIsCopied] = useState(false);

    useEffect(() => {
        if (!isCopied) return;

        const timeout = setTimeout(() => setIsCopied(false), 2000);
        return () => clearTimeout(timeout);
    }, [isCopied]);

    return (
        <>
            <Button
                data-slot="code-block-copy-button"
                data-copied={isCopied || undefined}
                variant={variant}
                size={size}
                aria-label={isCopied ? "Copied" : "Copy"}
                className={className}
                onClick={(event) => {
                    onClick?.(event);
                    navigator.clipboard
                        .writeText(value)
                        .then(() => setIsCopied(true))
                        .catch(() => {});
                }}
                {...props}
            >
                <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                        key={isCopied ? "copied" : "copy"}
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.7 }}
                        transition={{ duration: 0.12 }}
                    >
                        {isCopied ? <Check /> : <Copy01 />}
                    </motion.span>
                </AnimatePresence>
            </Button>
            <span aria-live="polite" className="sr-only">
                {isCopied ? "Copied" : ""}
            </span>
        </>
    );
}

function CodeBlockContent({
    className,
    children,
    style,
    wrap = false,
    lineNumbers = false,
    startLine = 1,
    ...props
}: ComponentProps<"pre"> & {
    wrap?: boolean;
    lineNumbers?: boolean;
    startLine?: number;
}) {
    return (
        <pre
            data-slot="code-block-content"
            data-wrap={wrap || undefined}
            data-numbered={lineNumbers || undefined}
            dir="ltr"
            tabIndex={0}
            style={{ counterReset: `line ${startLine - 1}`, ...style }}
            className={cn(
                "no-scrollbar min-h-0 min-w-0 scroll-fade-x overflow-auto px-4 py-3.5 text-start font-mono leading-5 outline-none group-has-data-[slot=code-block-footer]/code-block:pb-2 group-has-data-[slot=code-block-header]/code-block:pt-2 group-data-[size=md]/code-block:px-5 group-data-[size=md]/code-block:py-4 group-data-[size=md]/code-block:leading-6 group-data-[size=md]/code-block:group-has-data-[slot=code-block-header]/code-block:pt-2.5 data-wrap:scroll-fade-y data-wrap:wrap-break-word data-wrap:whitespace-pre-wrap",
                className,
            )}
            {...props}
        >
            <code
                data-slot="code-block-code"
                className="grid min-h-lh min-w-max content-start in-data-numbered:grid-cols-[auto_1fr] in-data-wrap:min-w-0"
            >
                {lineNumbers && typeof children === "string"
                    ? children
                          .replace(/\n$/, "")
                          .split("\n")
                          .map((line, index) => <CodeBlockLine key={index}>{line}</CodeBlockLine>)
                    : children}
            </code>
        </pre>
    );
}

const codeBlockLineVariants = cva(
    "relative -mx-4 block min-h-lh px-4 group-data-[size=md]/code-block:-mx-5 group-data-[size=md]/code-block:px-5 after:absolute after:start-1.5 after:top-0 after:select-none group-data-[size=md]/code-block:after:start-2 in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-4 in-data-numbered:[counter-increment:line] in-data-numbered:before:min-w-5 in-data-numbered:before:text-end in-data-numbered:before:text-foreground/40 in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']",
    {
        variants: {
            variant: {
                default: "",
                added: "bg-accent after:text-muted-foreground after:content-['+']",
                removed:
                    "bg-destructive/10 after:text-destructive after:content-['−'] dark:bg-destructive/15",
                highlighted: "bg-accent",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    },
);

function CodeBlockLine({
    className,
    variant = "default",
    children,
    ...props
}: ComponentProps<"span"> & VariantProps<typeof codeBlockLineVariants>) {
    // An empty line holds a newline so copying a selection keeps blank lines.
    const isEmpty =
        children === undefined ||
        children === null ||
        children === "" ||
        (Array.isArray(children) && children.length === 0);

    return (
        <span
            data-slot="code-block-line"
            data-variant={variant}
            className={cn(codeBlockLineVariants({ variant }), className)}
            {...props}
        >
            <span data-slot="code-block-line-content" className="min-w-0">
                {isEmpty ? "\n" : children}
            </span>
        </span>
    );
}

function CodeBlockFooter({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="code-block-footer"
            className={cn(
                "flex min-w-0 shrink-0 items-center gap-2 px-4 pb-3 font-sans text-xs text-muted-foreground group-data-[size=md]/code-block:px-5 group-data-[size=md]/code-block:pb-3.5 group-data-[size=md]/code-block:text-sm",
                className,
            )}
            {...props}
        />
    );
}

export {
    CodeBlock,
    CodeBlockHeader,
    CodeBlockTitle,
    CodeBlockActions,
    CodeBlockCopyButton,
    CodeBlockContent,
    CodeBlockLine,
    CodeBlockFooter,
    codeBlockVariants,
};
```

## Links

- Interactive page: `/components/code-block`
- shadcn Code Block: https://ui.shadcn.com/docs/components/base/code-block
