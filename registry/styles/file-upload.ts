// File Upload's look, shared by the UI SDK and Base UI versions. Copied from Untitled UI's
// FileUpload: a drop zone (12px radius, a 1px border-secondary ring that becomes a 2px brand ring
// while a file is over it, a 40px "modern" icon tile, a medium "Click to upload" link beside "or
// drag and drop", then a 12px hint that turns red when a file is refused) and list items (the file
// tile, a medium name, size and a status with an icon, a 24px delete button, an 8px progress bar
// with its percentage). Items are `bar` (bordered, bar underneath) or `fill` (the item fills left
// to right as it uploads). Spacing is Tight: 12px padding and gaps where Untitled has 16/24px.
export const fileUploadClassName = "flex flex-col gap-3";

export const fileUploadListClassName = "flex flex-col gap-2";

export const fileUploadDropZoneClassName =
    "relative flex flex-col items-center gap-3 rounded-xl bg-background px-4 py-4 text-muted-foreground ring-1 ring-border transition duration-100 ease-linear ring-inset data-dragging:ring-2 data-dragging:ring-primary data-disabled:cursor-not-allowed data-disabled:bg-secondary";

export const fileUploadIconTileClassName =
    "flex size-10 items-center justify-center rounded-lg bg-background text-secondary-foreground shadow-xs-skeuomorphic ring-1 ring-input ring-inset group-data-disabled/upload:opacity-50 [&_svg]:size-5";

export const fileUploadLinkClassName =
    "cursor-pointer rounded text-sm font-medium text-foreground underline decoration-transparent underline-offset-4 outline-ring transition-[text-decoration-color] duration-100 ease-linear hover:decoration-current peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-disabled:cursor-not-allowed peer-disabled:opacity-50";

export const fileUploadHintClassName =
    "text-xs leading-4.5 transition duration-100 ease-linear data-invalid:text-destructive";

export const fileUploadItemClassName =
    "relative flex gap-3 rounded-xl bg-background p-3 text-sm ring-1 ring-border transition-shadow duration-100 ease-linear ring-inset data-failed:ring-2 data-failed:ring-destructive data-[variant=fill]:overflow-hidden data-[variant=fill]:ring-0";

export const fileUploadFileIconClassName =
    "relative flex size-10 shrink-0 items-center justify-center rounded-lg bg-background text-icon ring-1 ring-border ring-inset [&_svg]:size-5";

export const fileUploadNameClassName = "truncate font-medium text-secondary-foreground";

export const fileUploadMetaClassName = "mt-0.5 flex items-center gap-2 text-muted-foreground";

export const fileUploadStatusClassName =
    "flex items-center gap-1 font-medium [&_svg]:size-4 [&_svg]:stroke-[2.5px]";

export const fileUploadBarClassName = "mt-1 flex w-full items-center gap-3";

export const fileUploadBarTrackClassName =
    "relative h-2 flex-1 overflow-hidden rounded-md bg-border dark:bg-input";

export const fileUploadBarIndicatorClassName =
    "h-full w-(--upload-progress) rounded-md bg-primary transition-[width] duration-75 ease-linear";

export const fileUploadFillClassName =
    "absolute inset-0 -translate-x-(--upload-left) bg-secondary transition-transform duration-75 ease-linear data-complete:opacity-0";

export const fileUploadRetryClassName =
    "mt-1.5 cursor-pointer rounded text-sm font-medium text-destructive underline decoration-transparent underline-offset-4 outline-ring hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2";

export function formatFileSize(bytes: number) {
    if (bytes === 0) return "0 KB";
    const suffixes = ["B", "KB", "MB", "GB", "TB"];
    const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), suffixes.length - 1);
    return `${Math.floor(bytes / 1024 ** i)} ${suffixes[i]}`;
}

export type FileUploadItemVariant = "bar" | "fill";

export type FileUploadDropZoneProps = {
    // What can be dropped, shown under the link and red after a refusal.
    hint?: string;
    // MIME types, wildcards or extensions, as the native accept attribute takes them.
    accept?: string;
    multiple?: boolean;
    // Bytes per file.
    maxSize?: number;
    disabled?: boolean;
    className?: string;
    onDropFiles?: (files: File[]) => void;
    onDropUnacceptedFiles?: (files: File[]) => void;
    onSizeLimitExceed?: (files: File[]) => void;
};

export type FileUploadItemProps = {
    name: string;
    // Bytes.
    size: number;
    // 0 to 100.
    progress: number;
    failed?: boolean;
    variant?: FileUploadItemVariant;
    className?: string;
    onDelete?: () => void;
    onRetry?: () => void;
};
