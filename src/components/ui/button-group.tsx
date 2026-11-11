import { mergeProps } from "@base-ui/react/merge-props";
import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps } from "react";

const buttonGroupVariants = cva(
    "isolate flex w-fit items-stretch rounded-lg shadow-xs *:focus-visible:relative *:focus-visible:z-10 *:active:scale-100! has-[>[data-slot=button-group]]:gap-2 has-[>[data-slot=button-group]]:shadow-none [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1",
    {
        variants: {
            orientation: {
                horizontal:
                    "*:data-slot:rounded-e-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-e-lg! [&>[data-slot]~[data-slot]]:-ms-px [&>[data-slot]~[data-slot]]:rounded-s-none",
                vertical:
                    "flex-col *:data-slot:rounded-b-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-b-lg! [&>[data-slot]~[data-slot]]:-mt-px [&>[data-slot]~[data-slot]]:rounded-t-none",
            },
        },
        defaultVariants: {
            orientation: "horizontal",
        },
    },
);

function ButtonGroup({
    className,
    orientation = "horizontal",
    ...props
}: ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>) {
    return (
        <div
            role="group"
            data-slot="button-group"
            data-orientation={orientation}
            className={cn(buttonGroupVariants({ orientation }), className)}
            {...props}
        />
    );
}

function ButtonGroupText({ className, render, ...props }: useRender.ComponentProps<"div">) {
    return useRender({
        defaultTagName: "div",
        props: mergeProps<"div">(
            {
                className: cn(
                    "flex items-center gap-2 rounded-lg bg-secondary px-3.5 text-sm font-medium text-foreground/80 ring-1 ring-input ring-inset [&_svg]:pointer-events-none [&_svg]:text-foreground/40 [&_svg:not([class*='size-'])]:size-5",
                    className,
                ),
            },
            props,
        ),
        render,
        state: {
            slot: "button-group-text",
        },
    });
}

function ButtonGroupSeparator({
    className,
    orientation = "vertical",
    ...props
}: SeparatorPrimitive.Props) {
    return (
        <SeparatorPrimitive
            data-slot="button-group-separator"
            orientation={orientation}
            className={cn(
                "relative z-10 shrink-0 self-stretch bg-input data-horizontal:h-px data-horizontal:w-auto data-vertical:h-auto data-vertical:w-px",
                className,
            )}
            {...props}
        />
    );
}

export { ButtonGroup, ButtonGroupSeparator, ButtonGroupText, buttonGroupVariants };
