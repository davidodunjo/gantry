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
import {
    Avatar as AvatarPrimitive,
    AvatarFallback as AvatarFallbackPrimitive,
    AvatarImage as AvatarImagePrimitive,
} from "@ui-sdk/react/avatar";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Styled<Props> = Omit<Props, "className"> & { className?: string };

function Avatar({
    className,
    size = "default",
    ...props
}: Styled<ComponentProps<typeof AvatarPrimitive>> & { size?: AvatarSize }) {
    return (
        <AvatarPrimitive data-size={size} className={cn(avatarClassName, className)} {...props} />
    );
}

function AvatarImage({ className, ...props }: Styled<ComponentProps<typeof AvatarImagePrimitive>>) {
    return <AvatarImagePrimitive className={cn(avatarImageClassName, className)} {...props} />;
}

function AvatarFallback({
    className,
    ...props
}: Styled<ComponentProps<typeof AvatarFallbackPrimitive>>) {
    return (
        <AvatarFallbackPrimitive className={cn(avatarFallbackClassName, className)} {...props} />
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
