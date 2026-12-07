import { type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { badgeDotClassName, badgeDotClassNames, badgeVariants } from "./badge";

type BadgeProps = ComponentProps<"span"> & VariantProps<typeof badgeVariants>;

// Badge has no behaviour, so the UI SDK and Base UI versions are the same markup over shared styles.
function Badge({
    className,
    variant = "default",
    size = "default",
    shape = "pill",
    ...props
}: BadgeProps) {
    return (
        <span
            data-slot="badge"
            data-variant={variant}
            data-size={size}
            className={cn(badgeVariants({ variant, size, shape }), className)}
            {...props}
        />
    );
}

// A small status dot in the badge's own colour; pass the badge's variant.
function BadgeDot({
    className,
    variant = "default",
    ...props
}: ComponentProps<"span"> & {
    variant?: NonNullable<VariantProps<typeof badgeVariants>["variant"]>;
}) {
    return (
        <span
            data-slot="badge-dot"
            aria-hidden="true"
            className={cn(badgeDotClassName, badgeDotClassNames[variant], className)}
            {...props}
        />
    );
}

export { Badge, BadgeDot, badgeVariants };
