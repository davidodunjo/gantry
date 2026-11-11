import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps } from "react";

function BubbleGroup({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="bubble-group"
            className={cn("flex min-w-0 flex-col gap-1.5", className)}
            {...props}
        />
    );
}

const bubbleVariants = cva(
    "group/bubble relative flex w-fit max-w-[80%] min-w-0 flex-col gap-1 group-data-[align=end]/message:self-end data-[align=end]:self-end",
    {
        variants: {
            variant: {
                default:
                    "*:data-[slot=bubble-content]:bg-primary *:data-[slot=bubble-content]:text-primary-foreground *:data-[slot=bubble-content]:ring-transparent [&>[data-slot=bubble-content]:is(button,a):hover]:bg-primary/90",
                secondary:
                    "*:data-[slot=bubble-content]:bg-secondary [&>[data-slot=bubble-content]:is(button,a):hover]:bg-[color-mix(in_srgb,var(--secondary),var(--foreground)_6%)]",
                muted: "*:data-[slot=bubble-content]:bg-accent *:data-[slot=bubble-content]:ring-transparent [&>[data-slot=bubble-content]:is(button,a):hover]:bg-[color-mix(in_srgb,var(--accent),var(--foreground)_6%)]",
                tinted: "*:data-[slot=bubble-content]:bg-[color-mix(in_srgb,var(--card),var(--foreground)_8%)] *:data-[slot=bubble-content]:ring-transparent [&>[data-slot=bubble-content]:is(button,a):hover]:bg-[color-mix(in_srgb,var(--card),var(--foreground)_12%)]",
                outline:
                    "*:data-[slot=bubble-content]:bg-card [&>[data-slot=bubble-content]:is(button,a):hover]:bg-[color-mix(in_srgb,var(--card),var(--foreground)_4%)]",
                ghost: "max-w-full *:data-[slot=bubble-content]:rounded-none *:data-[slot=bubble-content]:p-0 *:data-[slot=bubble-content]:ring-transparent",
                destructive:
                    "*:data-[slot=bubble-content]:bg-destructive/10 *:data-[slot=bubble-content]:text-destructive *:data-[slot=bubble-content]:ring-destructive/20 [&>[data-slot=bubble-content]:is(button,a):hover]:bg-destructive/15",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    },
);

function Bubble({
    variant = "default",
    align = "start",
    className,
    ...props
}: ComponentProps<"div"> & VariantProps<typeof bubbleVariants> & { align?: "start" | "end" }) {
    return (
        <div
            data-slot="bubble"
            data-variant={variant}
            data-align={align}
            className={cn(bubbleVariants({ variant }), className)}
            {...props}
        />
    );
}

function BubbleContent({ className, render, ...props }: useRender.ComponentProps<"div">) {
    return useRender({
        defaultTagName: "div",
        props: mergeProps<"div">(
            {
                className: cn(
                    "w-fit max-w-full min-w-0 overflow-hidden rounded-lg rounded-ss-none px-3 py-2 text-base leading-6 wrap-break-word text-foreground ring-1 ring-border transition-colors duration-100 ease-linear ring-inset group-data-[align=end]/bubble:self-end [button]:text-start [button,a]:focus-visible:outline-2 [button,a]:focus-visible:outline-offset-2 [button,a]:focus-visible:outline-ring [[data-align=end]_&]:rounded-ss-lg [[data-align=end]_&]:rounded-se-none",
                    className,
                ),
            },
            props,
        ),
        render,
        state: { slot: "bubble-content" },
    });
}

const bubbleReactionsVariants = cva(
    "absolute z-10 flex w-fit shrink-0 items-center justify-center gap-1 rounded-full bg-card px-1.5 py-0.5 text-sm shadow-xs ring-1 ring-border ring-inset has-[button]:p-0",
    {
        variants: {
            side: {
                top: "top-0 -translate-y-3/4",
                bottom: "bottom-0 translate-y-3/4",
            },
            align: {
                start: "start-3",
                end: "end-3",
            },
        },
        defaultVariants: {
            side: "bottom",
            align: "end",
        },
    },
);

function BubbleReactions({
    side = "bottom",
    align = "end",
    className,
    ...props
}: ComponentProps<"div"> & { align?: "start" | "end"; side?: "top" | "bottom" }) {
    return (
        <div
            data-slot="bubble-reactions"
            data-align={align}
            data-side={side}
            className={cn(bubbleReactionsVariants({ side, align }), className)}
            {...props}
        />
    );
}

export { BubbleGroup, Bubble, BubbleContent, BubbleReactions };
