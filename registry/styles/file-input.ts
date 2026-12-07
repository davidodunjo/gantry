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
    buttonText?: string;
    accept?: string;
    multiple?: boolean;
    disabled?: boolean;
    loading?: boolean;
    name?: string;
    id?: string;
    className?: string;
    onFilesChange?: (files: File[]) => void;
    "aria-label"?: string;
    "aria-invalid"?: boolean;
};
