import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps } from "react";

const markerVariants = cva(
    "group/marker relative flex min-h-5 w-full items-center gap-2 text-start text-sm leading-5 font-medium text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:text-foreground/40 [&_svg:not([class*='size-'])]:size-4 [a]:rounded [a]:underline [a]:decoration-foreground/25 [a]:underline-offset-3 [a]:transition-[color,text-decoration-color] [a]:duration-feedback [a]:ease-feedback [a]:hover:text-foreground [a]:hover:decoration-foreground/50 [a]:focus-visible:outline-2 [a]:focus-visible:outline-offset-2 [a]:focus-visible:outline-ring",
    {
        variants: {
            variant: {
                default: "",
                separator:
                    "gap-2 before:h-px before:min-w-0 before:flex-1 before:bg-border after:h-px after:min-w-0 after:flex-1 after:bg-border",
                border: "border-b border-border pb-2",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    },
);

function Marker({
    className,
    variant = "default",
    render,
    ...props
}: useRender.ComponentProps<"div"> & VariantProps<typeof markerVariants>) {
    return useRender({
        defaultTagName: "div",
        props: mergeProps<"div">({ className: cn(markerVariants({ variant }), className) }, props),
        render,
        state: { slot: "marker", variant },
    });
}

function MarkerIcon({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="marker-icon"
            aria-hidden="true"
            className={cn(
                "inline-flex size-4 shrink-0 items-center justify-center [&_svg:not([class*='size-'])]:size-4",
                className,
            )}
            {...props}
        />
    );
}

function MarkerContent({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="marker-content"
            className={cn(
                "min-w-0 wrap-break-word group-data-[variant=separator]/marker:flex-none group-data-[variant=separator]/marker:text-center *:[a]:rounded *:[a]:underline *:[a]:decoration-foreground/25 *:[a]:underline-offset-3 *:[a]:transition-[color,text-decoration-color] *:[a]:duration-feedback *:[a]:ease-feedback *:[a]:hover:text-foreground *:[a]:hover:decoration-foreground/50 *:[a]:focus-visible:outline-2 *:[a]:focus-visible:outline-offset-2 *:[a]:focus-visible:outline-ring",
                className,
            )}
            {...props}
        />
    );
}

export { Marker, MarkerIcon, MarkerContent, markerVariants };
