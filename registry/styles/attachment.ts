import { cva } from "class-variance-authority";

// Attachment's look. Untitled UI has no chat attachment, so it is its file-upload item shrunk to a
// chip: a 12px-radius surface (border-secondary ring, shadow-xs), a 32px tile with the file icon or
// a picture, a 14/500 name over a 12px muted size, and a quiet remove action. `filled` drops the ring
// for `bg-foreground/6` (for use inside a bubble or the composer).
export const attachmentVariantNames = ["default", "filled"] as const;

export const attachmentVariants = cva(
    "relative flex h-12 w-fit max-w-64 min-w-0 items-center gap-2 overflow-hidden rounded-lg p-2 pe-2.5 text-sm [a]:cursor-pointer [button]:cursor-pointer",
    {
        variants: {
            variant: {
                default: "bg-background shadow-xs ring-1 ring-border ring-inset",
                filled: "bg-foreground/6",
            },
        },
        defaultVariants: { variant: "default" },
    },
);

export const attachmentIconClassName =
    "flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-md bg-background text-secondary-foreground shadow-xs-skeuomorphic ring-1 ring-input ring-inset [&_img]:size-full [&_img]:object-cover [&_svg]:size-4 [&_svg]:stroke-[2.25px]";

export const attachmentContentClassName = "flex min-w-0 flex-1 flex-col";

export const attachmentNameClassName = "truncate text-sm leading-4 font-medium text-foreground";

export const attachmentMetaClassName = "truncate text-xs leading-4 text-muted-foreground";

// A thin bar along the bottom edge while a file is uploading.
export const attachmentProgressClassName =
    "absolute inset-x-0 bottom-0 h-0.5 bg-foreground/6 [&>span]:block [&>span]:h-full [&>span]:w-(--progress) [&>span]:bg-primary [&>span]:transition-[width] [&>span]:duration-100 [&>span]:ease-linear";

export const attachmentRemoveClassName = "-me-1 shrink-0";
