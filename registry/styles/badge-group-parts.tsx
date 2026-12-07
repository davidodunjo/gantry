import { ArrowRight } from "@untitledui/icons";
import type { VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import {
    badgeGroupAddonClassName,
    badgeGroupIconClassName,
    badgeGroupVariants,
} from "./badge-group";

type BadgeGroupProps = ComponentProps<"div"> & VariantProps<typeof badgeGroupVariants>;

// Badge Group has no behaviour, so the UI SDK and Base UI versions are the same markup. Put it in
// a link or button to make it clickable.
function BadgeGroup({
    className,
    variant = "default",
    size = "default",
    align = "leading",
    ...props
}: BadgeGroupProps) {
    return (
        <div
            data-slot="badge-group"
            data-variant={variant}
            data-size={size}
            data-align={align}
            className={cn(badgeGroupVariants({ variant, size, align }), className)}
            {...props}
        />
    );
}

function BadgeGroupAddon({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="badge-group-addon"
            className={cn(badgeGroupAddonClassName, className)}
            {...props}
        />
    );
}

// Untitled's trailing arrow, for the end of a leading-addon group.
function BadgeGroupArrow({ className, ...props }: ComponentProps<typeof ArrowRight>) {
    return (
        <ArrowRight
            data-slot="badge-group-arrow"
            aria-hidden="true"
            className={cn(badgeGroupIconClassName, className)}
            {...props}
        />
    );
}

export { BadgeGroup, BadgeGroupAddon, BadgeGroupArrow, badgeGroupVariants };
