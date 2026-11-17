---
title: Attachment
description: Shows a file that is attached or on its way. A shadcn-compatible Attachment with the Untitled UI look.
base: base
component: true
---

# Attachment

Shows a file that is attached or on its way. Gantry's Attachment keeps shadcn's nine parts and takes Untitled UI's file upload rows: a card with an inset ring, a file-type icon from `@untitledui/file-icons`, and a ghost remove button.

## Quick reference

```tsx
import { FileIcon } from "@untitledui/file-icons";
import { XClose } from "@untitledui/icons";
import {
    Attachment,
    AttachmentAction,
    AttachmentActions,
    AttachmentContent,
    AttachmentDescription,
    AttachmentMedia,
    AttachmentTitle,
} from "@/components/ui/attachment";

<Attachment size="lg">
    <AttachmentMedia>
        <FileIcon type="pdf" variant="gray" className="dark:hidden" />
        <FileIcon type="pdf" variant="gray" theme="dark" className="not-dark:hidden" />
    </AttachmentMedia>
    <AttachmentContent>
        <AttachmentTitle>Q3 report.pdf</AttachmentTitle>
        <AttachmentDescription>2.4 MB</AttachmentDescription>
    </AttachmentContent>
    <AttachmentActions>
        <AttachmentAction aria-label="Remove">
            <XClose />
        </AttachmentAction>
    </AttachmentActions>
</Attachment>;
```

- Default size: `default`, the most compact. `lg` is Untitled's upload row.
- Default state: `done`. `uploading` and `processing` shimmer the title, `error` turns it red, and `idle` dashes the edge.
- `AttachmentMedia` sizes a bare svg to fill it, which suits file-type icons.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/attachment
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/attachment.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add @base-ui/react class-variance-authority cn @untitledui/icons @untitledui/file-icons
```

2. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Add Gantry's Button, which `AttachmentAction` renders.

4. Save the source in the [Source](#source) section as `components/ui/attachment.tsx`.

5. Update the import paths to match your project.

## Usage

### A row of attachments

```tsx
<AttachmentGroup>
    {files.map((file) => (
        <Attachment key={file.id} orientation="vertical">
            ...
        </Attachment>
    ))}
</AttachmentGroup>
```

### Open on click

`AttachmentTrigger` covers the whole attachment. Actions sit above it.

```tsx
<Attachment>
    <AttachmentTrigger aria-label="Open Q3 report.pdf" onClick={openFile} />
    ...
</Attachment>
```

## API reference

### Attachment

Accepts every native `<div>` attribute.

| Prop          | Type                                                         | Default        | Description                                |
| ------------- | ------------------------------------------------------------ | -------------- | ------------------------------------------ |
| `state`       | `"idle" \| "uploading" \| "processing" \| "error" \| "done"` | `"done"`       | Upload progress.                           |
| `size`        | `"default" \| "md" \| "lg"`                                  | `"default"`    | Padding, gap, type size and media size.    |
| `orientation` | `"horizontal" \| "vertical"`                                 | `"horizontal"` | A row, or a tile with the media on top.    |
| `className`   | `string`                                                     | none           | Merged last, so its classes win conflicts. |

### AttachmentMedia

| Prop      | Type                | Default  | Description                                   |
| --------- | ------------------- | -------- | --------------------------------------------- |
| `variant` | `"icon" \| "image"` | `"icon"` | `image` crops an `<img>` to a rounded square. |

### AttachmentAction

Gantry's Button, `ghost` and `icon-xs` by default. Give it an `aria-label`.

### AttachmentTrigger

A `<button>` over the whole attachment. Accepts `render` to make it a link.

### AttachmentGroup, AttachmentContent, AttachmentTitle, AttachmentDescription, AttachmentActions

Each accepts its native element's attributes. `AttachmentGroup` scrolls sideways with snapping and faded edges.

### Attributes

| Attribute                                     | Set on | Effect                                                    |
| --------------------------------------------- | ------ | --------------------------------------------------------- |
| `data-slot="attachment"`                      | Root   | Set automatically.                                        |
| `data-state`, `data-size`, `data-orientation` | Root   | Set automatically from `state`, `size` and `orientation`. |
| `data-slot="attachment-media"`                | Media  | Set automatically, with `data-variant`.                   |

## Variants

| Media variant | Look                                                                        |
| ------------- | --------------------------------------------------------------------------- |
| `icon`        | The svg fills the media. Vertical tiles show a 48px icon on `bg-secondary`. |
| `image`       | Cropped square on `bg-secondary`, 60% opacity while uploading.              |

## Sizes

| Size      | Padding     | Gap  | Media | Text |
| --------- | ----------- | ---- | ----- | ---- |
| `default` | 8px by 6px  | 8px  | 32px  | 12px |
| `md`      | 12px by 8px | 10px | 36px  | 14px |
| `lg`      | 16px        | 12px | 40px  | 14px |

Horizontal attachments are at least 192px wide. Vertical ones are 112px, or 144px with content.

## Anatomy

```text
AttachmentGroup (optional)
└── Attachment
    ├── AttachmentTrigger (optional)
    ├── AttachmentMedia
    ├── AttachmentContent
    │   ├── AttachmentTitle
    │   └── AttachmentDescription
    └── AttachmentActions
        └── AttachmentAction
```

## States

| State                     | Look                                                        |
| ------------------------- | ----------------------------------------------------------- |
| `idle`                    | Dashed `outline-input` edge, no shadow.                     |
| `uploading`, `processing` | Title shimmers. Images dim to 60%.                          |
| `error`                   | 2px `ring-destructive/40`, red description and icon.        |
| Hover                     | With a trigger, the card darkens 4% over 100ms.             |
| Focus                     | 2px `outline-ring`, offset 2px, when the trigger has focus. |

## Required tokens

```css
@theme inline {
    --color-background: var(--background);
    --color-foreground: var(--foreground);
    --color-muted-foreground: var(--muted-foreground);
    --color-card: var(--card);
    --color-card-foreground: var(--card-foreground);
    --color-primary: var(--primary);
    --color-primary-foreground: var(--primary-foreground);
    --color-secondary: var(--secondary);
    --color-accent: var(--accent);
    --color-border: var(--border);
    --color-input: var(--input);
    --color-ring: var(--ring);
    --color-destructive: var(--destructive);
    --shadow-skeuomorphic: inset 0 -2px 0 rgb(0 0 0 / 0.05), 0 1px 2px rgb(0 0 0 / 0.05);
}

:root {
    --background: #f5f5f5;
    --foreground: #171717;
    --muted-foreground: #171717b0;
    --card: #fbfbfb;
    --card-foreground: var(--foreground);
    --primary: var(--foreground);
    --primary-foreground: var(--background);
    --secondary: #1717170d;
    --accent: #1717170d;
    --border: #1717171f;
    --input: color-mix(in srgb, var(--foreground) 18%, transparent);
    --ring: var(--muted-foreground);
    --destructive: oklch(0.577 0.245 27.325);
}

.dark {
    --background: #111111;
    --foreground: #ececec;
    --muted-foreground: #ecececa8;
    --card: #1a1a1a;
    --secondary: #ececec12;
    --accent: #ececec12;
    --border: #ececec24;
    --destructive: oklch(0.704 0.191 22.216);
}
```

## Differences from shadcn

| Topic | shadcn                          | Gantry                                                                  |
| ----- | ------------------------------- | ----------------------------------------------------------------------- |
| Sizes | `xs`, `sm` and `default`        | `default`, `md` and `lg`, smallest first; `lg` is Untitled's upload row |
| Edges | Border, dashed when idle        | Inset ring and `shadow-xs`, dashed outline when idle                    |
| Media | Tinted square with a small icon | A bare file-type icon that fills the media                              |
| Error | Translucent red border          | 2px `ring-destructive/40`, as Untitled's failed upload                  |

## Rules

- Do use `@untitledui/file-icons` with `variant="gray"` for file types.
- Do give every `AttachmentAction` an `aria-label`.
- Do not put more than two actions on an attachment.

## Source

`components/ui/attachment.tsx`

```tsx
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";

const attachmentVariants = cva(
    "group/attachment relative flex max-w-full min-w-0 shrink-0 flex-wrap rounded-xl bg-card text-card-foreground shadow-xs ring-1 ring-border transition-[background-color,box-shadow] duration-100 ease-linear ring-inset has-[[data-slot=attachment-trigger]:focus-visible]:outline-2 has-[[data-slot=attachment-trigger]:focus-visible]:outline-offset-2 has-[[data-slot=attachment-trigger]:focus-visible]:outline-ring has-[>a,>button]:hover:bg-[color-mix(in_srgb,var(--card),var(--foreground)_4%)] data-[state=error]:ring-2 data-[state=error]:ring-destructive/40 data-[state=idle]:shadow-none data-[state=idle]:ring-0 data-[state=idle]:outline-1 data-[state=idle]:-outline-offset-1 data-[state=idle]:outline-input data-[state=idle]:outline-dashed",
    {
        variants: {
            size: {
                default:
                    "gap-2 rounded-lg text-xs has-data-[slot=attachment-content]:px-2 has-data-[slot=attachment-content]:py-1.5 has-data-[slot=attachment-media]:p-1.5",
                md: "gap-2.5 text-sm has-data-[slot=attachment-content]:px-3 has-data-[slot=attachment-content]:py-2 has-data-[slot=attachment-media]:p-2",
                lg: "gap-3 text-sm has-data-[slot=attachment-content]:p-4 has-data-[slot=attachment-media]:p-4",
            },
            orientation: {
                horizontal: "min-w-48 items-center",
                vertical:
                    "w-28 flex-col has-data-[slot=attachment-content]:w-36 data-[size=lg]:w-36 data-[size=lg]:has-data-[slot=attachment-content]:w-44",
            },
        },
    },
);

function Attachment({
    className,
    state = "done",
    size = "default",
    orientation = "horizontal",
    ...props
}: ComponentProps<"div"> &
    VariantProps<typeof attachmentVariants> & {
        state?: "idle" | "uploading" | "processing" | "error" | "done";
    }) {
    return (
        <div
            data-slot="attachment"
            data-state={state}
            data-size={size}
            data-orientation={orientation}
            className={cn(attachmentVariants({ size, orientation }), className)}
            {...props}
        />
    );
}

const attachmentMediaVariants = cva(
    "relative flex aspect-square w-8 shrink-0 items-center justify-center overflow-hidden text-foreground/55 group-data-[orientation=vertical]/attachment:w-full! group-data-[size=lg]/attachment:w-10 group-data-[size=md]/attachment:w-9 group-data-[state=error]/attachment:text-destructive *:data-[slot=spinner]:size-5 [&_svg]:pointer-events-none",
    {
        variants: {
            variant: {
                icon: "group-data-[orientation=vertical]/attachment:rounded-lg group-data-[orientation=vertical]/attachment:bg-secondary [&>svg:not([class*='size-'])]:size-full group-data-[orientation=vertical]/attachment:[&>svg:not([class*='size-'])]:size-12",
                image: "rounded-md bg-secondary group-data-[orientation=vertical]/attachment:rounded-lg group-data-[size=lg]/attachment:rounded-lg *:[img]:aspect-square *:[img]:w-full *:[img]:object-cover group-data-[state=processing]/attachment:*:[img]:opacity-60 group-data-[state=uploading]/attachment:*:[img]:opacity-60",
            },
        },
        defaultVariants: {
            variant: "icon",
        },
    },
);

function AttachmentMedia({
    className,
    variant = "icon",
    ...props
}: ComponentProps<"div"> & VariantProps<typeof attachmentMediaVariants>) {
    return (
        <div
            data-slot="attachment-media"
            data-variant={variant}
            className={cn(attachmentMediaVariants({ variant }), className)}
            {...props}
        />
    );
}

function AttachmentContent({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="attachment-content"
            className={cn(
                "max-w-full min-w-0 flex-1 group-data-[orientation=vertical]/attachment:px-1",
                className,
            )}
            {...props}
        />
    );
}

function AttachmentTitle({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="attachment-title"
            className={cn(
                "block max-w-full min-w-0 truncate font-medium text-foreground/80 group-data-[state=processing]/attachment:shimmer group-data-[state=uploading]/attachment:shimmer motion-reduce:shimmer-none",
                className,
            )}
            {...props}
        />
    );
}

function AttachmentDescription({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="attachment-description"
            className={cn(
                "block max-w-full min-w-0 truncate font-normal text-muted-foreground group-data-[size=default]/attachment:text-[11px] group-data-[state=error]/attachment:text-destructive",
                className,
            )}
            {...props}
        />
    );
}

function AttachmentActions({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="attachment-actions"
            className={cn(
                "relative z-20 flex shrink-0 items-center group-data-[orientation=vertical]/attachment:absolute group-data-[orientation=vertical]/attachment:end-3 group-data-[orientation=vertical]/attachment:top-3 group-data-[orientation=vertical]/attachment:gap-1 group-data-[size=lg]/attachment:self-start",
                className,
            )}
            {...props}
        />
    );
}

function AttachmentAction({
    className,
    variant,
    size = "icon-xs",
    ...props
}: ComponentProps<typeof Button>) {
    return (
        <Button
            data-slot="attachment-action"
            variant={variant ?? "ghost"}
            size={size}
            className={cn(
                "group-data-[orientation=vertical]/attachment:m-0! group-data-[orientation=vertical]/attachment:bg-card group-data-[orientation=vertical]/attachment:shadow-xs group-data-[size=lg]/attachment:-me-2 group-data-[size=lg]/attachment:-mt-2",
                className,
            )}
            {...props}
        />
    );
}

function AttachmentTrigger({
    className,
    render,
    type,
    ...props
}: useRender.ComponentProps<"button">) {
    return useRender({
        defaultTagName: "button",
        props: mergeProps<"button">(
            {
                type: render ? type : (type ?? "button"),
                className: cn(
                    "absolute inset-0 z-10 cursor-pointer rounded-[inherit] outline-none",
                    className,
                ),
            },
            props,
        ),
        render,
        state: { slot: "attachment-trigger" },
    });
}

function AttachmentGroup({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="attachment-group"
            className={cn(
                "no-scrollbar flex min-w-0 scroll-fade-x snap-x snap-mandatory scroll-px-1 gap-3 overflow-x-auto overscroll-x-contain p-1 *:data-[slot=attachment]:flex-none *:data-[slot=attachment]:snap-start",
                className,
            )}
            {...props}
        />
    );
}

export {
    Attachment,
    AttachmentGroup,
    AttachmentMedia,
    AttachmentContent,
    AttachmentTitle,
    AttachmentDescription,
    AttachmentActions,
    AttachmentAction,
    AttachmentTrigger,
};
```

## Links

- Interactive page: `/components/attachment`
- shadcn Attachment: https://ui.shadcn.com/docs/components/base/attachment
