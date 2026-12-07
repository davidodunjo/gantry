import type { VariantProps } from "class-variance-authority";
import type { ComponentProps, CSSProperties } from "react";
import { cn } from "@/lib/utils";
import {
    attachmentContentClassName,
    attachmentIconClassName,
    attachmentMetaClassName,
    attachmentNameClassName,
    attachmentProgressClassName,
    attachmentVariants,
} from "./attachment";

// The parts without behaviour, shared by both bases. Each base adds AttachmentRemove, which wears
// its own Button and Tooltip.
function Attachment({
    className,
    variant = "default",
    ...props
}: ComponentProps<"div"> & VariantProps<typeof attachmentVariants>) {
    return (
        <div
            data-slot="attachment"
            data-variant={variant}
            className={cn(attachmentVariants({ variant }), className)}
            {...props}
        />
    );
}

// The 32px tile: put one Untitled file icon, or an <img>, inside.
function AttachmentIcon({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="attachment-icon"
            className={cn(attachmentIconClassName, className)}
            {...props}
        />
    );
}

function AttachmentContent({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="attachment-content"
            className={cn(attachmentContentClassName, className)}
            {...props}
        />
    );
}

function AttachmentName({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="attachment-name"
            className={cn(attachmentNameClassName, className)}
            {...props}
        />
    );
}

function AttachmentMeta({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="attachment-meta"
            className={cn(attachmentMetaClassName, className)}
            {...props}
        />
    );
}

// Upload progress from 0 to 100.
function AttachmentProgress({
    className,
    value,
    ...props
}: Omit<ComponentProps<"div">, "children"> & { value: number }) {
    return (
        <div
            data-slot="attachment-progress"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={value}
            className={cn(attachmentProgressClassName, className)}
            style={{ "--progress": `${value}%` } as CSSProperties}
            {...props}
        >
            <span />
        </div>
    );
}

export {
    Attachment,
    AttachmentContent,
    AttachmentIcon,
    AttachmentMeta,
    AttachmentName,
    AttachmentProgress,
    attachmentVariants,
};
