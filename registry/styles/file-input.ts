// File Input's look, shared by the UI SDK and Base UI versions. Copied from Untitled UI's InputFile:
// a read-only Input showing the chosen file names (or a placeholder) with a secondary Button
// ("Upload") attached to its end, joined by a 1px overlap. Clicking either opens the picker. Sizes
// follow Input: default 36, md 40, lg 44.
import { buttonVariants } from "@registry/styles/button";
import { type InputSize, inputClassName, inputSizeNames } from "@registry/styles/input";

export { inputSizeNames as fileInputSizeNames };

export type FileInputSize = InputSize;

export const fileInputClassName = "flex w-full min-w-0";

export function fileInputFieldClassName(size: FileInputSize, loading: boolean) {
    return `${inputClassName(size)} min-w-0 flex-1 cursor-pointer rounded-e-none text-ellipsis ${loading ? "pe-9" : ""}`;
}

export function fileInputButtonClassName(size: FileInputSize) {
    return `${buttonVariants({ variant: "outline", size })} -ms-px rounded-s-none disabled:cursor-not-allowed disabled:opacity-50`;
}

export const fileInputSpinnerClassName =
    "pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-icon";

export type FileInputProps = {
    size?: FileInputSize;
    placeholder?: string;
    // The button's text.
    buttonText?: string;
    // MIME types or extensions, as the native accept attribute takes them.
    accept?: string;
    multiple?: boolean;
    disabled?: boolean;
    // Shows a spinner in the field while the files are being sent.
    loading?: boolean;
    name?: string;
    id?: string;
    className?: string;
    onFilesChange?: (files: File[]) => void;
    "aria-label"?: string;
    "aria-invalid"?: boolean;
};
