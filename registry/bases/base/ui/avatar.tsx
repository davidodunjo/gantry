import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import {
    type AvatarSize,
    avatarBadgeClassName,
    avatarClassName,
    avatarFallbackClassName,
    avatarGroupClassName,
    avatarGroupCountClassName,
    avatarImageClassName,
    avatarStatusClassNames,
} from "@registry/styles/avatar";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Styled<Props> = Omit<Props, "className"> & { className?: string };

function Avatar({
    className,
    size = "default",
    ...props
}: Styled<AvatarPrimitive.Root.Props> & { size?: AvatarSize }) {
    return (
        <AvatarPrimitive.Root
            data-slot="avatar"
            data-size={size}
            className={cn(avatarClassName, className)}
            {...props}
        />
    );
}

function AvatarImage({ className, ...props }: Styled<AvatarPrimitive.Image.Props>) {
    return (
        <AvatarPrimitive.Image
            data-slot="avatar-image"
            className={cn(avatarImageClassName, className)}
            {...props}
        />
    );
}

function AvatarFallback({ className, ...props }: Styled<AvatarPrimitive.Fallback.Props>) {
    return (
        <AvatarPrimitive.Fallback
            data-slot="avatar-fallback"
            className={cn(avatarFallbackClassName, className)}
            {...props}
        />
    );
}

// A status dot (online or offline) or any small mark, in the bottom-right corner.
function AvatarBadge({
    className,
    status,
    ...props
}: ComponentProps<"span"> & { status?: keyof typeof avatarStatusClassNames }) {
    return (
        <span
            data-slot="avatar-badge"
            className={cn(
                avatarBadgeClassName,
                status && avatarStatusClassNames[status],
                className,
            )}
            {...props}
        />
    );
}

function AvatarGroup({ className, ...props }: ComponentProps<"div">) {
    return (
        <div data-slot="avatar-group" className={cn(avatarGroupClassName, className)} {...props} />
    );
}

function AvatarGroupCount({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="avatar-group-count"
            className={cn(avatarGroupCountClassName, className)}
            {...props}
        />
    );
}

export { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage };
