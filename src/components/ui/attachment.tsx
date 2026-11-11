import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";

const attachmentVariants = cva(
    "group/attachment relative flex max-w-full min-w-0 shrink-0 flex-wrap rounded-xl bg-card text-card-foreground shadow-xs ring-1 ring-border transition-[background-color,box-shadow] duration-100 ease-linear ring-inset has-[[data-slot=attachment-trigger]:focus-visible]:outline-2 has-[[data-slot=attachment-trigger]:focus-visible]:outline-offset-2 has-[[data-slot=attachment-trigger]:focus-visible]:outline-ring has-[>a,>button]:hover:bg-[color-mix(in_srgb,var(--card),var(--foreground)_4%)] data-[state=error]:ring-2 data-[state=error]:ring-destructive/40 data-[state=idle]:shadow-none data-[state=idle]:ring-0 data-[state=idle]:outline-1 data-[state=idle]:-outline-offset-1 data-[state=idle]:outline-input data-[state=idle]:outline-dashed",
    {
        variants: {
            size: {
                default:
                    "gap-2 rounded-lg text-xs has-data-[slot=attachment-content]:px-2 has-data-[slot=attachment-content]:py-1.5 has-data-[slot=attachment-media]:p-1.5",
                md: "gap-2.5 text-sm has-data-[slot=attachment-content]:px-3 has-data-[slot=attachment-content]:py-2 has-data-[slot=attachment-media]:p-2",
                lg: "gap-3 text-sm has-data-[slot=attachment-content]:p-4 has-data-[slot=attachment-media]:p-4",
            },
            orientation: {
                horizontal: "min-w-48 items-center",
                vertical:
                    "w-28 flex-col has-data-[slot=attachment-content]:w-36 data-[size=lg]:w-36 data-[size=lg]:has-data-[slot=attachment-content]:w-44",
            },
        },
    },
);

function Attachment({
    className,
    state = "done",
    size = "default",
    orientation = "horizontal",
    ...props
}: ComponentProps<"div"> &
    VariantProps<typeof attachmentVariants> & {
        state?: "idle" | "uploading" | "processing" | "error" | "done";
    }) {
    return (
        <div
            data-slot="attachment"
            data-state={state}
            data-size={size}
            data-orientation={orientation}
            className={cn(attachmentVariants({ size, orientation }), className)}
            {...props}
        />
    );
}

const attachmentMediaVariants = cva(
    "relative flex aspect-square w-8 shrink-0 items-center justify-center overflow-hidden text-foreground/55 group-data-[orientation=vertical]/attachment:w-full! group-data-[size=lg]/attachment:w-10 group-data-[size=md]/attachment:w-9 group-data-[state=error]/attachment:text-destructive *:data-[slot=spinner]:size-5 [&_svg]:pointer-events-none",
    {
        variants: {
            variant: {
                icon: "group-data-[orientation=vertical]/attachment:rounded-lg group-data-[orientation=vertical]/attachment:bg-secondary [&>svg:not([class*='size-'])]:size-full group-data-[orientation=vertical]/attachment:[&>svg:not([class*='size-'])]:size-12",
                image: "rounded-md bg-secondary group-data-[orientation=vertical]/attachment:rounded-lg group-data-[size=lg]/attachment:rounded-lg *:[img]:aspect-square *:[img]:w-full *:[img]:object-cover group-data-[state=processing]/attachment:*:[img]:opacity-60 group-data-[state=uploading]/attachment:*:[img]:opacity-60",
            },
        },
        defaultVariants: {
            variant: "icon",
        },
    },
);

function AttachmentMedia({
    className,
    variant = "icon",
    ...props
}: ComponentProps<"div"> & VariantProps<typeof attachmentMediaVariants>) {
    return (
        <div
            data-slot="attachment-media"
            data-variant={variant}
            className={cn(attachmentMediaVariants({ variant }), className)}
            {...props}
        />
    );
}

function AttachmentContent({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="attachment-content"
            className={cn(
                "max-w-full min-w-0 flex-1 group-data-[orientation=vertical]/attachment:px-1",
                className,
            )}
            {...props}
        />
    );
}

function AttachmentTitle({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="attachment-title"
            className={cn(
                "block max-w-full min-w-0 truncate font-medium text-foreground/80 group-data-[state=processing]/attachment:shimmer group-data-[state=uploading]/attachment:shimmer motion-reduce:shimmer-none",
                className,
            )}
            {...props}
        />
    );
}

function AttachmentDescription({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="attachment-description"
            className={cn(
                "block max-w-full min-w-0 truncate font-normal text-muted-foreground group-data-[size=default]/attachment:text-[11px] group-data-[state=error]/attachment:text-destructive",
                className,
            )}
            {...props}
        />
    );
}

function AttachmentActions({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="attachment-actions"
            className={cn(
                "relative z-20 flex shrink-0 items-center group-data-[orientation=vertical]/attachment:absolute group-data-[orientation=vertical]/attachment:end-3 group-data-[orientation=vertical]/attachment:top-3 group-data-[orientation=vertical]/attachment:gap-1 group-data-[size=lg]/attachment:self-start",
                className,
            )}
            {...props}
        />
    );
}

function AttachmentAction({
    className,
    variant,
    size = "icon-xs",
    ...props
}: ComponentProps<typeof Button>) {
    return (
        <Button
            data-slot="attachment-action"
            variant={variant ?? "ghost"}
            size={size}
            className={cn(
                "group-data-[orientation=vertical]/attachment:m-0! group-data-[orientation=vertical]/attachment:bg-card group-data-[orientation=vertical]/attachment:shadow-xs group-data-[size=lg]/attachment:-me-2 group-data-[size=lg]/attachment:-mt-2",
                className,
            )}
            {...props}
        />
    );
}

function AttachmentTrigger({
    className,
    render,
    type,
    ...props
}: useRender.ComponentProps<"button">) {
    return useRender({
        defaultTagName: "button",
        props: mergeProps<"button">(
            {
                type: render ? type : (type ?? "button"),
                className: cn(
                    "absolute inset-0 z-10 cursor-pointer rounded-[inherit] outline-none",
                    className,
                ),
            },
            props,
        ),
        render,
        state: { slot: "attachment-trigger" },
    });
}

function AttachmentGroup({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="attachment-group"
            className={cn(
                "no-scrollbar flex min-w-0 scroll-fade-x snap-x snap-mandatory scroll-px-1 gap-3 overflow-x-auto overscroll-x-contain p-1 *:data-[slot=attachment]:flex-none *:data-[slot=attachment]:snap-start",
                className,
            )}
            {...props}
        />
    );
}

export {
    Attachment,
    AttachmentGroup,
    AttachmentMedia,
    AttachmentContent,
    AttachmentTitle,
    AttachmentDescription,
    AttachmentActions,
    AttachmentAction,
    AttachmentTrigger,
};
