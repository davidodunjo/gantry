---
title: Message Scroller
description: Keeps a chat transcript pinned to its newest message. A shadcn-compatible Message Scroller with the Untitled UI look.
base: base
component: true
---

# Message Scroller

Keeps a chat transcript pinned to its newest message. Gantry's Message Scroller keeps shadcn's six parts and three hooks on `@shadcn/react`, and pairs with Gantry's Message and Bubble. Its jump button is a round outline button with a soft shadow that rises into place when the reader scrolls away from the end.

## Quick reference

```tsx
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Message, MessageContent } from "@/components/ui/message";
import {
    MessageScroller,
    MessageScrollerButton,
    MessageScrollerContent,
    MessageScrollerItem,
    MessageScrollerProvider,
    MessageScrollerViewport,
} from "@/components/ui/message-scroller";

<MessageScrollerProvider autoScroll>
    <MessageScroller className="h-80">
        <MessageScrollerViewport>
            <MessageScrollerContent className="p-4">
                {messages.map((message) => (
                    <MessageScrollerItem
                        key={message.id}
                        messageId={message.id}
                        scrollAnchor={message.role === "user"}
                    >
                        <Message align={message.role === "user" ? "end" : "start"}>
                            <MessageContent>
                                <Bubble>
                                    <BubbleContent>{message.text}</BubbleContent>
                                </Bubble>
                            </MessageContent>
                        </Message>
                    </MessageScrollerItem>
                ))}
            </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton />
    </MessageScroller>
</MessageScrollerProvider>;
```

- The transcript opens at its end. Set `autoScroll` on the provider to follow new messages while the reader is at the end.
- `scrollAnchor` marks the messages a new turn scrolls to, usually the user's, so a long reply starts at its question.
- `MessageScroller` needs a height. It clips, and its viewport scrolls.
- The viewport is a focusable `role="region"` labelled "Messages", and the content is a `role="log"`.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/message-scroller
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/message-scroller.json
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

2. Add Gantry's Button, which the jump button renders.

3. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

4. Save the source in the [Source](#source) section as `components/ui/message-scroller.tsx`.

5. Update the import paths to match your project.

## Usage

### Open at the start

```tsx
<MessageScrollerProvider defaultScrollPosition="start">…</MessageScrollerProvider>
```

### Scroll from code

`useMessageScroller` works anywhere inside the provider.

```tsx
function JumpToFirstUnread({ messageId }: { messageId: string }) {
    const { scrollToMessage } = useMessageScroller();

    return (
        <Button variant="outline" size="xs" onClick={() => scrollToMessage(messageId)}>
            First unread
        </Button>
    );
}
```

### Loading older messages

Set `preserveScrollOnPrepend` so adding messages above keeps the reader's place.

```tsx
<MessageScrollerViewport preserveScrollOnPrepend>…</MessageScrollerViewport>
```

### A jump-to-start button

```tsx
<MessageScrollerButton direction="start" />
```

## API reference

### MessageScrollerProvider

Holds the scroll state. Put it around `MessageScroller` and anything that calls the hooks.

| Prop                     | Type                                | Default | Description                                         |
| ------------------------ | ----------------------------------- | ------- | --------------------------------------------------- |
| `autoScroll`             | `boolean`                           | `false` | Follows new content while the reader is at the end. |
| `defaultScrollPosition`  | `"start" \| "end" \| "last-anchor"` | `"end"` | Where the transcript opens.                         |
| `scrollEdgeThreshold`    | `number`                            | `8`     | Pixels from an edge that still count as at it.      |
| `scrollPreviousItemPeek` | `number`                            | `64`    | Pixels of the previous message left showing.        |
| `scrollMargin`           | `number`                            | `0`     | Space kept above a message scrolled into view.      |

### MessageScroller

Accepts every native `<div>` attribute. Sets `data-scrollable` to the edges it can scroll toward.

### MessageScrollerViewport

Accepts every native `<div>` attribute.

| Prop                      | Type      | Default | Description                                    |
| ------------------------- | --------- | ------- | ---------------------------------------------- |
| `preserveScrollOnPrepend` | `boolean` | `false` | Keeps the place when messages are added above. |

### MessageScrollerContent

Accepts every native `<div>` attribute. Stacks messages 24px apart.

| Prop              | Type     | Default | Description                         |
| ----------------- | -------- | ------- | ----------------------------------- |
| `spacerClassName` | `string` | none    | Class for the spacer below content. |

### MessageScrollerItem

Accepts every native `<div>` attribute.

| Prop           | Type      | Default | Description                               |
| -------------- | --------- | ------- | ----------------------------------------- |
| `messageId`    | `string`  | none    | Names the message for `scrollToMessage`.  |
| `scrollAnchor` | `boolean` | `false` | A new turn scrolls to this message's top. |

### MessageScrollerButton

Accepts every Button prop and the primitive's own.

| Prop        | Type               | Default     | Description             |
| ----------- | ------------------ | ----------- | ----------------------- |
| `direction` | `"start" \| "end"` | `"end"`     | Which edge it jumps to. |
| `behavior`  | `ScrollBehavior`   | `"smooth"`  | How it scrolls.         |
| `variant`   | Button variant     | `"outline"` | Button look.            |
| `size`      | Button size        | `"icon-xs"` | Button size, 32px.      |

### Hooks

| Hook                           | Returns                                                   |
| ------------------------------ | --------------------------------------------------------- |
| `useMessageScroller`           | `scrollToEnd`, `scrollToStart` and `scrollToMessage(id)`. |
| `useMessageScrollerScrollable` | `{ start, end }`, whether each edge is reachable.         |
| `useMessageScrollerVisibility` | `{ currentAnchorId, visibleMessageIds }`.                 |

### Attributes

| Attribute                               | Set on   | Effect                                     |
| --------------------------------------- | -------- | ------------------------------------------ |
| `data-slot="message-scroller"`          | Root     | Set automatically, with `data-scrollable`. |
| `data-slot="message-scroller-viewport"` | Viewport | Set automatically.                         |
| `data-autoscrolling`                    | Viewport | Present while following new content.       |
| `data-pending-scroll`                   | Viewport | Present before the first scroll; hides it. |
| `data-slot="message-scroller-content"`  | Content  | Set automatically.                         |
| `data-slot="message-scroller-item"`     | Item     | Set automatically, with `data-message-id`. |
| `data-slot="message-scroller-button"`   | Button   | Set automatically, with `data-direction`.  |
| `data-active`                           | Button   | `true` when there is somewhere to jump to. |

## Variants

The jump button takes any Button `variant`. The default is `outline`.

## Sizes

The jump button takes any Button `size`. The default is `icon-xs`, 32px, 16px from the edge it serves. Messages sit 24px apart.

## Anatomy

```text
MessageScrollerProvider
└── MessageScroller
    ├── MessageScrollerViewport
    │   └── MessageScrollerContent
    │       └── MessageScrollerItem (one per message)
    │           └── Message
    └── MessageScrollerButton (optional)
```

## States

| State          | Look                                                                    |
| -------------- | ----------------------------------------------------------------------- |
| At the end     | Jump button hidden: 95% scale, transparent, 100% lower, over 300ms.     |
| Scrolled up    | Jump button rises to full size and opacity over 200ms with an ease out. |
| Autoscrolling  | The scrollbar thumb turns transparent.                                  |
| Viewport focus | 2px `outline-ring` inset 2px.                                           |

## Required tokens

```css
@theme inline {
    --color-foreground: var(--foreground);
    --color-card: var(--card);
    --color-input: var(--input);
    --color-ring: var(--ring);
}

:root {
    --foreground: #171717;
    --card: #fbfbfb;
    --input: color-mix(in srgb, var(--foreground) 18%, transparent);
    --ring: var(--muted-foreground);
}

.dark {
    --foreground: #ececec;
    --card: #1a1a1a;
}
```

## Differences from shadcn

| Topic       | shadcn                                  | Gantry                                         |
| ----------- | --------------------------------------- | ---------------------------------------------- |
| Jump button | `secondary`, `icon-sm`, `bg-background` | `outline`, `icon-xs`, round with `shadow-lg`   |
| Scrollbar   | Custom thin scrollbar utilities         | Native thin scrollbar, as the rest of the site |
| Edge fade   | A fade at the bottom edge               | None, so the newest message is never dimmed    |
| Focus       | None on the viewport                    | 2px `outline-ring`, inset                      |
| Icon        | Lucide arrow                            | Untitled `ArrowDown`                           |

## Rules

- Do give every item a `messageId` that stays the same across renders.
- Do set `scrollAnchor` on the user's messages in an assistant chat.
- Do give `MessageScroller` a fixed height or a flex parent that limits it.
- Do not render a transcript without a way back to the end. Keep the jump button.

## Source

`components/ui/message-scroller.tsx`

```tsx
import {
    MessageScroller as MessageScrollerPrimitive,
    useMessageScroller,
    useMessageScrollerScrollable,
    useMessageScrollerVisibility,
} from "@shadcn/react/message-scroller";
import { ArrowDown } from "@untitledui/icons";
import { cn } from "cn";
import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";

function MessageScrollerProvider(props: ComponentProps<typeof MessageScrollerPrimitive.Provider>) {
    return <MessageScrollerPrimitive.Provider {...props} />;
}

function MessageScroller({
    className,
    ...props
}: ComponentProps<typeof MessageScrollerPrimitive.Root>) {
    return (
        <MessageScrollerPrimitive.Root
            data-slot="message-scroller"
            className={cn(
                "group/message-scroller relative flex size-full min-h-0 flex-col overflow-hidden",
                className,
            )}
            {...props}
        />
    );
}

function MessageScrollerViewport({
    className,
    ...props
}: ComponentProps<typeof MessageScrollerPrimitive.Viewport>) {
    return (
        <MessageScrollerPrimitive.Viewport
            data-slot="message-scroller-viewport"
            className={cn(
                "size-full min-h-0 min-w-0 [scrollbar-width:thin] [scrollbar-gutter:stable] overflow-y-auto overscroll-contain contain-content outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring data-autoscrolling:[scrollbar-color:transparent_transparent] data-pending-scroll:invisible",
                className,
            )}
            {...props}
        />
    );
}

function MessageScrollerContent({
    className,
    ...props
}: ComponentProps<typeof MessageScrollerPrimitive.Content>) {
    return (
        <MessageScrollerPrimitive.Content
            data-slot="message-scroller-content"
            className={cn("flex h-max min-h-full flex-col gap-6", className)}
            {...props}
        />
    );
}

function MessageScrollerItem({
    className,
    scrollAnchor = false,
    ...props
}: ComponentProps<typeof MessageScrollerPrimitive.Item>) {
    return (
        <MessageScrollerPrimitive.Item
            data-slot="message-scroller-item"
            scrollAnchor={scrollAnchor}
            className={cn(
                "min-w-0 shrink-0 [contain-intrinsic-size:auto_10rem] [content-visibility:auto]",
                className,
            )}
            {...props}
        />
    );
}

function MessageScrollerButton({
    direction = "end",
    className,
    children,
    render,
    variant = "outline",
    size = "icon-xs",
    ...props
}: ComponentProps<typeof MessageScrollerPrimitive.Button> &
    Pick<ComponentProps<typeof Button>, "variant" | "size">) {
    return (
        <MessageScrollerPrimitive.Button
            data-slot="message-scroller-button"
            data-direction={direction}
            direction={direction}
            className={cn(
                "absolute start-1/2 -translate-x-1/2 rounded-full shadow-lg transition-[translate,scale,opacity] duration-200 data-[active=false]:pointer-events-none data-[active=false]:scale-95 data-[active=false]:opacity-0 data-[active=false]:duration-300 data-[active=false]:ease-[cubic-bezier(0.7,0,0.84,0)] data-[active=true]:translate-y-0 data-[active=true]:scale-100 data-[active=true]:opacity-100 data-[active=true]:ease-[cubic-bezier(0.23,1,0.32,1)] data-[direction=end]:bottom-4 data-[direction=end]:data-[active=false]:translate-y-full data-[direction=start]:top-4 data-[direction=start]:data-[active=false]:-translate-y-full rtl:translate-x-1/2 data-[direction=start]:[&_svg]:rotate-180",
                className,
            )}
            render={render ?? <Button variant={variant} size={size} />}
            {...props}
        >
            {children ?? (
                <>
                    <ArrowDown />
                    <span className="sr-only">
                        {direction === "end" ? "Scroll to end" : "Scroll to start"}
                    </span>
                </>
            )}
        </MessageScrollerPrimitive.Button>
    );
}

export {
    MessageScrollerProvider,
    MessageScroller,
    MessageScrollerViewport,
    MessageScrollerContent,
    MessageScrollerItem,
    MessageScrollerButton,
    useMessageScroller,
    useMessageScrollerScrollable,
    useMessageScrollerVisibility,
};
```

## Links

- Interactive page: `/components/message-scroller`
- shadcn Message Scroller: https://ui.shadcn.com/docs/components/base/message-scroller
