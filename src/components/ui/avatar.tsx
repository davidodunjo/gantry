import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps } from "react";

// Untitled UI's glass finish for status dots.
const badgeGloss =
    "radial-gradient(43.75% 43.75% at 50% 28.75%, rgb(255 255 255 / 0.05) 0%, rgb(255 255 255 / 0) 100%), radial-gradient(50% 50% at 50% 50%, rgb(255 255 255 / 0) 74.66%, rgb(255 255 255 / 0.18) 100%), radial-gradient(75% 75% at 50% 0%, rgb(255 255 255 / 0) 0%, rgb(255 255 255 / 0) 50%, rgb(255 255 255 / 0.08) 99%, rgb(255 255 255 / 0) 100%)";

const avatarVariants = cva(
    "group/avatar relative inline-flex shrink-0 rounded-full select-none before:pointer-events-none before:absolute before:inset-0 before:hidden before:rounded-full before:border before:border-white/32 before:mask-[linear-gradient(to_bottom,black_0%,transparent_25%,transparent_75%,black_100%)] after:pointer-events-none after:absolute after:inset-0 after:rounded-full after:outline-[0.5px] after:-outline-offset-[0.5px] after:outline-foreground/16",
    {
        variants: {
            size: {
                default: "size-6",
                md: "size-8 has-data-[slot=avatar-image]:before:block",
                lg: "size-10 has-data-[slot=avatar-image]:before:block",
                xl: "size-12 has-data-[slot=avatar-image]:before:block",
                "2xl": "size-14 has-data-[slot=avatar-image]:before:block",
                "3xl": "size-16 has-data-[slot=avatar-image]:before:block",
            },
        },
        defaultVariants: {
            size: "default",
        },
    },
);

function Avatar({
    className,
    size = "default",
    ...props
}: AvatarPrimitive.Root.Props & VariantProps<typeof avatarVariants>) {
    return (
        <AvatarPrimitive.Root
            data-slot="avatar"
            data-size={size}
            className={cn(avatarVariants({ size, className }))}
            {...props}
        />
    );
}

function AvatarImage({ className, ...props }: AvatarPrimitive.Image.Props) {
    return (
        <AvatarPrimitive.Image
            data-slot="avatar-image"
            className={cn("aspect-square size-full rounded-full object-cover", className)}
            {...props}
        />
    );
}

function AvatarFallback({ className, ...props }: AvatarPrimitive.Fallback.Props) {
    return (
        <AvatarPrimitive.Fallback
            data-slot="avatar-fallback"
            className={cn(
                "flex size-full items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--card),var(--foreground)_5%)] text-xs font-medium text-muted-foreground group-data-[size=2xl]/avatar:text-xl group-data-[size=3xl]/avatar:text-2xl group-data-[size=lg]/avatar:text-base group-data-[size=md]/avatar:text-sm group-data-[size=xl]/avatar:text-lg [&>svg]:size-4 [&>svg]:text-foreground/40 group-data-[size=2xl]/avatar:[&>svg]:size-8 group-data-[size=3xl]/avatar:[&>svg]:size-8 group-data-[size=lg]/avatar:[&>svg]:size-6 group-data-[size=md]/avatar:[&>svg]:size-5 group-data-[size=xl]/avatar:[&>svg]:size-7",
                className,
            )}
            {...props}
        />
    );
}

function AvatarBadge({ className, style, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="avatar-badge"
            className={cn(
                "absolute right-0 bottom-0 z-10 inline-flex size-1.5 items-center justify-center rounded-full bg-primary text-primary-foreground ring-[1.5px] ring-card select-none group-data-[size=2xl]/avatar:size-3.5 group-data-[size=3xl]/avatar:size-4 group-data-[size=lg]/avatar:size-2.5 group-data-[size=md]/avatar:size-2 group-data-[size=xl]/avatar:size-3 [&>svg]:size-3/4 group-data-[size=default]/avatar:[&>svg]:hidden",
                className,
            )}
            style={{ backgroundImage: badgeGloss, ...style }}
            {...props}
        />
    );
}

function AvatarGroup({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="avatar-group"
            className={cn(
                "group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-[1.5px] *:data-[slot=avatar]:ring-card",
                className,
            )}
            {...props}
        />
    );
}

function AvatarGroupCount({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="avatar-group-count"
            className={cn(
                "relative flex size-6 shrink-0 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--card),var(--foreground)_5%)] text-xs font-medium text-muted-foreground ring-[1.5px] ring-card group-has-data-[size=2xl]/avatar-group:size-14 group-has-data-[size=2xl]/avatar-group:text-xl group-has-data-[size=3xl]/avatar-group:size-16 group-has-data-[size=3xl]/avatar-group:text-2xl group-has-data-[size=lg]/avatar-group:size-10 group-has-data-[size=lg]/avatar-group:text-base group-has-data-[size=md]/avatar-group:size-8 group-has-data-[size=md]/avatar-group:text-sm group-has-data-[size=xl]/avatar-group:size-12 group-has-data-[size=xl]/avatar-group:text-lg [&>svg]:size-4 group-has-data-[size=lg]/avatar-group:[&>svg]:size-6 group-has-data-[size=md]/avatar-group:[&>svg]:size-5",
                className,
            )}
            {...props}
        />
    );
}

export {
    Avatar,
    AvatarImage,
    AvatarFallback,
    AvatarGroup,
    AvatarGroupCount,
    AvatarBadge,
    avatarVariants,
};
