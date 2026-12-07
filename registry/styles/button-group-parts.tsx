import type { VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import {
    buttonGroupSeparatorClassName,
    buttonGroupTextClassName,
    buttonGroupVariants,
} from "./button-group";

type ButtonGroupProps = ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>;

function ButtonGroup({
    className,
    variant = "default",
    orientation = "horizontal",
    ...props
}: ButtonGroupProps) {
    return (
        <div
            role="group"
            data-slot="button-group"
            data-variant={variant}
            data-orientation={orientation}
            className={cn(buttonGroupVariants({ variant, orientation }), className)}
            {...props}
        />
    );
}

function ButtonGroupText({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="button-group-text"
            className={cn(buttonGroupTextClassName, className)}
            {...props}
        />
    );
}

function ButtonGroupSeparator({
    className,
    orientation = "vertical",
    ...props
}: ComponentProps<"div"> & { orientation?: "horizontal" | "vertical" }) {
    return (
        <div
            role="separator"
            aria-orientation={orientation}
            data-slot="button-group-separator"
            data-orientation={orientation}
            className={cn(buttonGroupSeparatorClassName, className)}
            {...props}
        />
    );
}

export { ButtonGroup, ButtonGroupSeparator, ButtonGroupText, buttonGroupVariants };
