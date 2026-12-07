import { cva } from "class-variance-authority";

// Bubble's look. Untitled UI has no chat parts, so it is built from Gantry's tokens: a 16px
// radius, a 12px by 8px padding and 14/20 type. `default` is the quiet fill (`bg-foreground/6`, as
// every pill and group), `primary` is the sender's own message (brand fill), `outline` is Untitled's
// ring. Inside a Message the corner nearest the sender is squared, so a row reads as speech.
export const bubbleVariantNames = ["default", "primary", "outline"] as const;

export const bubbleVariants = cva(
    "relative w-fit max-w-full rounded-2xl px-3 py-2 text-sm leading-5 wrap-break-word whitespace-pre-wrap group-data-[role=assistant]/message:rounded-bl-md group-data-[role=user]/message:rounded-br-md [&_a]:underline [&_a]:underline-offset-2",
    {
        variants: {
            variant: {
                default: "bg-foreground/6 text-foreground",
                primary: "bg-primary text-primary-foreground",
                outline: "bg-background text-foreground ring-1 ring-border ring-inset",
            },
        },
        defaultVariants: { variant: "default" },
    },
);

export const bubbleTypingClassName =
    "inline-flex h-5 items-center gap-1 [&>span]:size-1.5 [&>span]:rounded-full [&>span]:bg-muted-foreground motion-safe:[&>span]:animate-pulse motion-safe:[&>span:nth-child(2)]:[animation-delay:150ms] motion-safe:[&>span:nth-child(3)]:[animation-delay:300ms]";
