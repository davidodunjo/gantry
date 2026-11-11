import { cn } from "cn";
import type { ComponentProps } from "react";

function MessageGroup({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="message-group"
            className={cn("flex min-w-0 flex-col gap-4", className)}
            {...props}
        />
    );
}

function Message({
    className,
    align = "start",
    ...props
}: ComponentProps<"div"> & { align?: "start" | "end" }) {
    return (
        <div
            data-slot="message"
            data-align={align}
            className={cn(
                "group/message relative flex w-full min-w-0 items-start gap-3 text-sm data-[align=end]:flex-row-reverse",
                className,
            )}
            {...props}
        />
    );
}

function MessageAvatar({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="message-avatar"
            className={cn(
                "flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-secondary outline-[0.5px] -outline-offset-[0.5px] outline-foreground/10 *:[img]:size-full *:[img]:object-cover",
                className,
            )}
            {...props}
        />
    );
}

function MessageContent({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="message-content"
            className={cn(
                "flex w-full min-w-0 flex-col gap-1.5 wrap-break-word group-data-[align=end]/message:*:data-slot:self-end",
                className,
            )}
            {...props}
        />
    );
}

function MessageHeader({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="message-header"
            className={cn(
                "flex max-w-full min-w-0 items-center gap-2 text-xs leading-[18px] font-normal text-muted-foreground *:[strong,cite]:truncate *:[strong,cite]:text-sm *:[strong,cite]:leading-5 *:[strong,cite]:font-medium *:[strong,cite]:text-foreground/80 *:[strong,cite]:not-italic",
                className,
            )}
            {...props}
        />
    );
}

function MessageFooter({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="message-footer"
            className={cn(
                "flex max-w-full min-w-0 items-center gap-2 text-xs leading-[18px] font-normal text-muted-foreground group-data-[align=end]/message:justify-end",
                className,
            )}
            {...props}
        />
    );
}

export { MessageGroup, Message, MessageAvatar, MessageContent, MessageFooter, MessageHeader };
