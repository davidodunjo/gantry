// Multi Select's look, shared by the UI SDK and Base UI versions. Copied from Untitled UI's
// MultiSelect: Select's field showing "3 selected" in medium text-primary (with optional
// supporting text) or the placeholder, opening Select's list as wide as the field, topped by a
// search row with a bottom border and an fg-quaternary search icon, and closed by a footer with a
// top border holding Reset and Select all. Selected rows carry Select's check on the right. Spacing
// is Tight: 32px rows, a 36px search row and an 8px footer where Untitled has 12px.
import { popupMotionClassName, popupSurfaceClassName } from "@registry/styles/popover";
import type { SelectSize } from "@registry/styles/select";

export {
    fieldSizeClassNames as multiSelectTriggerSizeClassNames,
    selectIconClassNames as multiSelectIconClassNames,
    selectItemClassName as multiSelectItemClassName,
    selectItemIndicatorClassName as multiSelectItemIndicatorClassName,
    selectItemTextClassName as multiSelectItemTextClassName,
    selectSizeNames as multiSelectSizeNames,
    selectTriggerClassName as multiSelectTriggerClassName,
} from "@registry/styles/select";

export const multiSelectValueClassName = "flex min-w-0 flex-1 items-center gap-1.5 truncate";

export const multiSelectCountClassName = "font-medium text-foreground";

export const multiSelectSupportingTextClassName = "truncate font-normal text-muted-foreground";

export const multiSelectPlaceholderClassName = "font-normal text-icon-hover";

export const multiSelectContentClassName = `relative isolate z-50 flex max-h-(--available-height) w-(--anchor-width) min-w-48 flex-col overflow-hidden ${popupSurfaceClassName} ${popupMotionClassName}`;

const searchSizeClassNames: Record<SelectSize, string> = {
    default: "gap-2 px-3 py-2 text-sm [&_svg]:size-4 [&_svg]:stroke-[2.25px]",
    md: "gap-2 px-3 py-2 text-base [&_svg]:size-5",
    lg: "gap-2 px-3.5 py-2.5 text-base [&_svg]:size-5",
};

export function multiSelectSearchClassName(size: SelectSize) {
    return `flex shrink-0 items-center border-b border-border [&_svg]:shrink-0 [&_svg]:text-icon ${searchSizeClassNames[size]}`;
}

export const multiSelectSearchInputClassName =
    "w-full min-w-0 appearance-none bg-transparent text-foreground outline-hidden placeholder:text-icon-hover";

const listHeightClassNames: Record<SelectSize, string> = {
    default: "max-h-60",
    md: "max-h-68",
    lg: "max-h-84",
};

export function multiSelectListClassName(size: SelectSize) {
    return `scrollbar-hidden flex min-h-0 flex-col gap-px overflow-y-auto overscroll-contain p-1 empty:hidden ${listHeightClassNames[size]}`;
}

export const multiSelectEmptyClassName =
    "flex flex-col items-center gap-1 px-3 py-4 text-center text-sm empty:hidden";

export const multiSelectEmptyTitleClassName = "font-medium text-foreground";

export const multiSelectEmptyDescriptionClassName = "text-muted-foreground";

export const multiSelectFooterClassName =
    "flex shrink-0 items-center justify-between gap-2 border-t border-border p-2";

export type MultiSelectItem = {
    value: string;
    label: string;
    disabled?: boolean;
};

export type MultiSelectProps = {
    items: readonly MultiSelectItem[];
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (value: string[]) => void;
    placeholder?: string;
    searchPlaceholder?: string;
    // Muted text after the count, such as "of 12 people".
    supportingText?: string;
    // How the count reads, "3 selected" by default.
    formatCount?: (count: number) => string;
    // The Reset and Select all footer.
    showFooter?: boolean;
    size?: SelectSize;
    disabled?: boolean;
    name?: string;
    id?: string;
    className?: string;
    "aria-label"?: string;
    "aria-invalid"?: boolean;
};

export const defaultFormatCount = (count: number) => `${count} selected`;

export function matchesSearch(label: string, search: string) {
    return label.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase());
}
