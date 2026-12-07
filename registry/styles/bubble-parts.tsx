import type { VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { bubbleTypingClassName, bubbleVariants } from "./bubble";

type BubbleProps = ComponentProps<"div"> & VariantProps<typeof bubbleVariants>;

// Bubble has no behaviour to swap, so both bases share this markup.
function Bubble({ className, variant = "default", ...props }: BubbleProps) {
    return (
        <div
            data-slot="bubble"
            data-variant={variant}
            className={cn(bubbleVariants({ variant }), className)}
            {...props}
        />
    );
}

// Three pulsing dots for a reply that is on its way. Still under reduced motion.
function BubbleTyping({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="bubble-typing"
            role="status"
            aria-label="Typing"
            className={cn(bubbleTypingClassName, className)}
            {...props}
        >
            <span />
            <span />
            <span />
        </span>
    );
}

export { Bubble, BubbleTyping, bubbleVariants };
