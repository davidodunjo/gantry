import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import {
    messageActionsClassName,
    messageAvatarClassName,
    messageClassName,
    messageContentClassName,
    messageMetaClassName,
    type messageRoleNames,
} from "./message";

type MessageProps = ComponentProps<"div"> & { role?: (typeof messageRoleNames)[number] };

// Message has no behaviour to swap, so both bases share this markup. `role` is who sent it.
function Message({ className, role = "assistant", ...props }: MessageProps) {
    return (
        <div
            data-slot="message"
            data-role={role}
            className={cn(messageClassName, className)}
            {...props}
        />
    );
}

function MessageAvatar({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="message-avatar"
            className={cn(messageAvatarClassName, className)}
            {...props}
        />
    );
}

function MessageContent({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="message-content"
            className={cn(messageContentClassName, className)}
            {...props}
        />
    );
}

// A name and a time over the bubble. Wrap the name in `<span data-name>`.
function MessageMeta({ className, ...props }: ComponentProps<"div">) {
    return (
        <div data-slot="message-meta" className={cn(messageMetaClassName, className)} {...props} />
    );
}

function MessageActions({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="message-actions"
            className={cn(messageActionsClassName, className)}
            {...props}
        />
    );
}

export { Message, MessageActions, MessageAvatar, MessageContent, MessageMeta };
