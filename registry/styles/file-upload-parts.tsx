import { CheckCircle, File06, UploadCloud02, XCircle } from "@untitledui/icons";
import {
    type ComponentProps,
    type CSSProperties,
    type DragEvent,
    type ReactNode,
    useId,
    useRef,
    useState,
} from "react";
import { cn } from "@/lib/utils";
import {
    type FileUploadDropZoneProps,
    type FileUploadItemProps,
    fileUploadBarClassName,
    fileUploadBarIndicatorClassName,
    fileUploadBarTrackClassName,
    fileUploadClassName,
    fileUploadDropZoneClassName,
    fileUploadFileIconClassName,
    fileUploadFillClassName,
    fileUploadHintClassName,
    fileUploadIconTileClassName,
    fileUploadItemClassName,
    fileUploadLinkClassName,
    fileUploadListClassName,
    fileUploadMetaClassName,
    fileUploadNameClassName,
    fileUploadRetryClassName,
    fileUploadStatusClassName,
    formatFileSize,
} from "./file-upload";

function FileUpload({ className, ...props }: ComponentProps<"div">) {
    return (
        <div data-slot="file-upload" className={cn(fileUploadClassName, className)} {...props} />
    );
}

function FileUploadList({ className, ...props }: ComponentProps<"ul">) {
    return (
        <ul
            data-slot="file-upload-list"
            className={cn(fileUploadListClassName, className)}
            {...props}
        />
    );
}

function acceptsFile(file: File, accept: string | undefined) {
    if (!accept) return true;
    return accept
        .split(",")
        .map((type) => type.trim().toLowerCase())
        .some((type) => {
            if (type.startsWith(".")) return file.name.toLowerCase().endsWith(type);
            if (type.endsWith("/*")) return file.type.startsWith(type.slice(0, -1));
            return file.type === type;
        });
}

// A native file input behind a styled link, plus drag and drop. File Upload has no base primitive
// to swap, so both bases share this markup.
function FileUploadDropZone({
    hint = "SVG, PNG, JPG or GIF (max. 800x400px)",
    accept,
    multiple = true,
    maxSize,
    disabled,
    className,
    onDropFiles,
    onDropUnacceptedFiles,
    onSizeLimitExceed,
}: FileUploadDropZoneProps) {
    const id = useId();
    const inputRef = useRef<HTMLInputElement>(null);
    const [dragging, setDragging] = useState(false);
    const [invalid, setInvalid] = useState(false);

    function process(list: File[]) {
        const files = multiple ? list : list.slice(0, 1);
        const accepted: File[] = [];
        const unaccepted: File[] = [];
        const oversized: File[] = [];
        for (const file of files) {
            if (maxSize && file.size > maxSize) oversized.push(file);
            else if (acceptsFile(file, accept)) accepted.push(file);
            else unaccepted.push(file);
        }
        setInvalid(oversized.length > 0 || unaccepted.length > 0);
        if (oversized.length) onSizeLimitExceed?.(oversized);
        if (accepted.length) onDropFiles?.(accepted);
        if (unaccepted.length) onDropUnacceptedFiles?.(unaccepted);
        if (inputRef.current) inputRef.current.value = "";
    }

    function over(event: DragEvent<HTMLDivElement>) {
        if (disabled) return;
        event.preventDefault();
        setDragging(true);
    }

    function leave(event: DragEvent<HTMLDivElement>) {
        if (disabled) return;
        event.preventDefault();
        setDragging(false);
    }

    return (
        <div
            data-slot="file-upload-dropzone"
            data-dragging={dragging || undefined}
            data-disabled={disabled || undefined}
            onDragOver={over}
            onDragEnter={over}
            onDragLeave={leave}
            onDragEnd={leave}
            onDrop={(event) => {
                leave(event);
                if (!disabled) process(Array.from(event.dataTransfer.files));
            }}
            className={cn("group/upload", fileUploadDropZoneClassName, className)}
        >
            <div className={fileUploadIconTileClassName}>
                <UploadCloud02 aria-hidden="true" />
            </div>
            <div className="flex flex-col items-center gap-1 text-center">
                <div className="flex flex-wrap justify-center gap-1">
                    <input
                        ref={inputRef}
                        id={id}
                        type="file"
                        className="peer sr-only"
                        disabled={disabled}
                        accept={accept}
                        multiple={multiple}
                        onChange={(event) => process(Array.from(event.target.files ?? []))}
                    />
                    <label htmlFor={id} className={fileUploadLinkClassName}>
                        Click to upload
                    </label>
                    <span className="text-sm max-md:hidden">or drag and drop</span>
                </div>
                <p data-invalid={invalid || undefined} className={fileUploadHintClassName}>
                    {hint}
                </p>
            </div>
        </div>
    );
}

// The delete button is passed in by each base so it can wear that base's Tooltip.
type FileUploadItemViewProps = FileUploadItemProps & { deleteAction: ReactNode };

function FileUploadItemView({
    name,
    size,
    progress,
    failed,
    variant = "bar",
    className,
    onRetry,
    deleteAction,
}: FileUploadItemViewProps) {
    const complete = progress >= 100;
    const fillFailed = variant === "fill" && failed;
    const status = failed ? (
        <span className={cn(fileUploadStatusClassName, "text-destructive")}>
            <XCircle aria-hidden="true" />
            Failed
        </span>
    ) : complete ? (
        <span className={cn(fileUploadStatusClassName, "text-secondary-foreground")}>
            <CheckCircle aria-hidden="true" />
            Complete
        </span>
    ) : (
        <span className={cn(fileUploadStatusClassName, "text-icon-hover")}>
            <UploadCloud02 aria-hidden="true" />
            Uploading...
        </span>
    );

    return (
        <li
            data-slot="file-upload-item"
            data-variant={variant}
            data-failed={failed || undefined}
            className={cn(fileUploadItemClassName, className)}
        >
            {variant === "fill" && (
                <>
                    <div
                        role="progressbar"
                        aria-label={name}
                        aria-valuenow={progress}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        data-complete={complete || undefined}
                        style={{ "--upload-left": `${100 - progress}%` } as CSSProperties}
                        className={fileUploadFillClassName}
                    />
                    <div
                        aria-hidden="true"
                        className={cn(
                            "absolute inset-0 rounded-[inherit] ring-1 ring-border transition duration-100 ease-linear ring-inset",
                            failed && "ring-2 ring-destructive",
                        )}
                    />
                </>
            )}
            <div className={fileUploadFileIconClassName}>
                <File06 aria-hidden="true" />
            </div>
            <div className="relative flex min-w-0 flex-1 flex-col items-start">
                <div className="flex w-full min-w-0 items-start gap-2">
                    <div className="min-w-0 flex-1">
                        <p className={fileUploadNameClassName}>{name}</p>
                        <div className={fileUploadMetaClassName}>
                            <span className="truncate whitespace-nowrap">
                                {fillFailed
                                    ? "Upload failed, please try again"
                                    : formatFileSize(size)}
                            </span>
                            {!fillFailed && (
                                <>
                                    <span aria-hidden="true" className="h-3 w-px bg-input" />
                                    {status}
                                </>
                            )}
                        </div>
                    </div>
                    <div className="-me-1 -mt-1">{deleteAction}</div>
                </div>
                {variant === "bar" && !failed && (
                    <div className={fileUploadBarClassName}>
                        <div
                            role="progressbar"
                            aria-label={name}
                            aria-valuenow={progress}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            className={fileUploadBarTrackClassName}
                        >
                            <div
                                className={fileUploadBarIndicatorClassName}
                                style={{ "--upload-progress": `${progress}%` } as CSSProperties}
                            />
                        </div>
                        <span className="w-9 text-end text-sm font-medium text-secondary-foreground tabular-nums">
                            {progress}%
                        </span>
                    </div>
                )}
                {failed && (
                    <button type="button" className={fileUploadRetryClassName} onClick={onRetry}>
                        Try again
                    </button>
                )}
            </div>
        </li>
    );
}

export { FileUpload, FileUploadDropZone, FileUploadItemView, FileUploadList, formatFileSize };
export type { FileUploadItemViewProps };
