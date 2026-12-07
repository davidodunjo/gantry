import { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import {
    type FileInputProps,
    fileInputButtonClassName,
    fileInputClassName,
    fileInputFieldClassName,
    fileInputSpinnerClassName,
} from "./file-input";

// File Input has no behaviour a base could swap: a hidden native file input behind a read-only
// field and a button, so both bases share this markup.
function FileInput({
    size = "default",
    placeholder = "Choose a file",
    buttonText = "Upload",
    accept,
    multiple,
    disabled,
    loading = false,
    name,
    id,
    className,
    onFilesChange,
    "aria-label": ariaLabel,
    "aria-invalid": invalid,
}: FileInputProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [names, setNames] = useState("");

    function open() {
        if (inputRef.current) inputRef.current.value = "";
        inputRef.current?.click();
    }

    return (
        <div data-slot="file-input" className={cn(fileInputClassName, className)}>
            <div className="relative flex min-w-0 flex-1">
                <input
                    id={id}
                    readOnly
                    value={names}
                    placeholder={placeholder}
                    disabled={disabled}
                    aria-label={ariaLabel}
                    aria-invalid={invalid || undefined}
                    aria-busy={loading || undefined}
                    data-slot="file-input-field"
                    className={fileInputFieldClassName(size, loading)}
                    onClick={open}
                    onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            open();
                        }
                    }}
                />
                {loading && (
                    <svg
                        aria-hidden="true"
                        fill="none"
                        viewBox="0 0 16 16"
                        className={fileInputSpinnerClassName}
                    >
                        <circle
                            className="stroke-current opacity-30"
                            cx="8"
                            cy="8"
                            r="6.5"
                            strokeWidth="1.5"
                        />
                        <circle
                            className="origin-center animate-spin stroke-current"
                            cx="8"
                            cy="8"
                            r="6.5"
                            strokeWidth="1.5"
                            strokeDasharray="10 40"
                            strokeLinecap="round"
                        />
                    </svg>
                )}
            </div>
            <button
                type="button"
                disabled={disabled}
                data-slot="file-input-button"
                className={fileInputButtonClassName(size)}
                onClick={open}
            >
                {buttonText}
            </button>
            <input
                ref={inputRef}
                type="file"
                name={name}
                tabIndex={-1}
                accept={accept}
                multiple={multiple}
                disabled={disabled}
                className="hidden"
                onChange={(event) => {
                    const files = Array.from(event.target.files ?? []);
                    setNames(files.map((file) => file.name).join(", "));
                    onFilesChange?.(files);
                }}
            />
        </div>
    );
}

export { FileInput };
