import { messageScrollerJumpClassName } from "@registry/styles/message-scroller";
import { MessageScrollerRoot, useMessageScroller } from "@registry/styles/message-scroller-parts";
import { ArrowDown } from "@untitledui/icons";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Button } from "./button";

// The jump button: hidden (and out of the tab order) while the reader is at the bottom.
function MessageScrollerJump({
    className,
    children = "Jump to latest",
    ...props
}: Omit<ComponentProps<typeof Button>, "variant" | "size">) {
    const { isAtBottom, scrollToBottom } = useMessageScroller();

    return (
        <Button
            data-slot="message-scroller-jump"
            data-hidden={isAtBottom || undefined}
            tabIndex={isAtBottom ? -1 : undefined}
            aria-hidden={isAtBottom || undefined}
            variant="outline"
            size="xs"
            className={cn(messageScrollerJumpClassName, className)}
            onClick={scrollToBottom}
            {...props}
        >
            <ArrowDown data-icon="inline-start" />
            {children}
        </Button>
    );
}

// The scroller with its jump button in place.
function MessageScroller(props: ComponentProps<typeof MessageScrollerRoot>) {
    return <MessageScrollerRoot jump={<MessageScrollerJump />} {...props} />;
}

export { MessageScroller, MessageScrollerJump };
