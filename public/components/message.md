---
title: Message
description: Puts a person, their words and a time together. A shadcn-compatible Message with the Untitled UI look.
base: base
component: true
---

# Message

Puts a person, their words and a time together. Gantry's Message keeps shadcn's six parts and lays them out as Untitled UI's messaging: a 32px avatar at the top, the name and time 6px above the bubble, and 12px between them.

## Quick reference

```tsx
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import {
    Message,
    MessageAvatar,
    MessageContent,
    MessageFooter,
    MessageGroup,
    MessageHeader,
} from "@/components/ui/message";

<MessageGroup>
    <Message>
        <MessageAvatar>
            <img src="/avatar.svg" alt="" />
        </MessageAvatar>
        <MessageContent>
            <MessageHeader>
                <strong>Olivia Rhye</strong>
                2:20pm
            </MessageHeader>
            <Bubble variant="secondary">
                <BubbleContent>Are we still on for Friday?</BubbleContent>
            </Bubble>
        </MessageContent>
    </Message>
    <Message align="end">
        <MessageContent>
            <Bubble variant="outline">
                <BubbleContent>Yes, see you at ten.</BubbleContent>
            </Bubble>
            <MessageFooter>Read 2:24pm</MessageFooter>
        </MessageContent>
    </Message>
</MessageGroup>;
```

- `align="end"` reverses the row and right-aligns the content, for your own messages.
- A `<strong>` or `<cite>` in the header is the name: 14px `font-medium`. The rest is the 12px time.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/message
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/message.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add cn
```

2. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Save the source in the [Source](#source) section as `components/ui/message.tsx`.

4. Update the import paths to match your project.

## API reference

### Message

Accepts every native `<div>` attribute.

| Prop        | Type               | Default   | Description                                |
| ----------- | ------------------ | --------- | ------------------------------------------ |
| `align`     | `"start" \| "end"` | `"start"` | Side the message sits on.                  |
| `className` | `string`           | none      | Merged last, so its classes win conflicts. |

### MessageGroup, MessageAvatar, MessageContent, MessageHeader, MessageFooter

Each accepts every native `<div>` attribute.

### Attributes

| Attribute                     | Set on  | Effect                          |
| ----------------------------- | ------- | ------------------------------- |
| `data-slot="message"`         | Root    | Set automatically.              |
| `data-align`                  | Root    | Set automatically from `align`. |
| `data-slot="message-avatar"`  | Avatar  | Set automatically.              |
| `data-slot="message-content"` | Content | Set automatically.              |
| `data-slot="message-header"`  | Header  | Set automatically.              |
| `data-slot="message-footer"`  | Footer  | Set automatically.              |

## Variants

Message has no variants. Its bubbles carry the look.

## Sizes

Message has one size: a 32px round avatar with a 0.5px inner outline, 12px between avatar and content, 6px between header and bubble, and 16px between messages in a group.

## Anatomy

```text
MessageGroup
└── Message
    ├── MessageAvatar (optional)
    └── MessageContent
        ├── MessageHeader (optional)
        ├── Bubble
        └── MessageFooter (optional)
```

## States

Message has no interactive states of its own.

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

| Topic   | shadcn                        | Gantry                                       |
| ------- | ----------------------------- | -------------------------------------------- |
| Avatar  | Bottom-aligned, `bg-muted`    | Top-aligned 32px, as Untitled                |
| Header  | 12px medium muted, inset 12px | 14px medium name and 12px time, flush        |
| Spacing | 8px between parts             | 12px beside the avatar, 6px above the bubble |

## Rules

- Do give others' messages an avatar and yours none, as Untitled does.
- Do put the name in `<strong>` so it takes the name style.
- Do not put more than one header in a message.

## Source

`components/ui/message.tsx`

```tsx
import { cn } from "cn";
import type { ComponentProps } from "react";

function MessageGroup({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="message-group"
            className={cn("flex min-w-0 flex-col gap-4", className)}
            {...props}
        />
    );
}

function Message({
    className,
    align = "start",
    ...props
}: ComponentProps<"div"> & { align?: "start" | "end" }) {
    return (
        <div
            data-slot="message"
            data-align={align}
            className={cn(
                "group/message relative flex w-full min-w-0 items-start gap-3 text-sm data-[align=end]:flex-row-reverse",
                className,
            )}
            {...props}
        />
    );
}

function MessageAvatar({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="message-avatar"
            className={cn(
                "flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-secondary outline-[0.5px] -outline-offset-[0.5px] outline-foreground/10 *:[img]:size-full *:[img]:object-cover",
                className,
            )}
            {...props}
        />
    );
}

function MessageContent({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="message-content"
            className={cn(
                "flex w-full min-w-0 flex-col gap-1.5 wrap-break-word group-data-[align=end]/message:*:data-slot:self-end",
                className,
            )}
            {...props}
        />
    );
}

function MessageHeader({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="message-header"
            className={cn(
                "flex max-w-full min-w-0 items-center gap-2 text-xs leading-[18px] font-normal text-muted-foreground *:[strong,cite]:truncate *:[strong,cite]:text-sm *:[strong,cite]:leading-5 *:[strong,cite]:font-medium *:[strong,cite]:text-foreground/80 *:[strong,cite]:not-italic",
                className,
            )}
            {...props}
        />
    );
}

function MessageFooter({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="message-footer"
            className={cn(
                "flex max-w-full min-w-0 items-center gap-2 text-xs leading-[18px] font-normal text-muted-foreground group-data-[align=end]/message:justify-end",
                className,
            )}
            {...props}
        />
    );
}

export { MessageGroup, Message, MessageAvatar, MessageContent, MessageFooter, MessageHeader };
```

## Links

- Interactive page: `/components/message`
- shadcn Message: https://ui.shadcn.com/docs/components/base/message
