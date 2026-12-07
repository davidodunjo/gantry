// Tag Select's look, shared by the UI SDK and Base UI versions. Untitled UI's TagSelect is a
// combobox whose field holds the chosen people as tags next to the search input, with Select's list
// opening as wide as the field and hiding rows already chosen. Gantry builds it from each base's
// Combobox chips, so the field, list and chip spacing are Combobox's; this module adds the optional
// 16px avatar inside a chip and the shared props.
export { selectSizeNames as tagSelectSizeNames } from "@registry/styles/select";

export const tagSelectAvatarClassName =
    "-ms-1 flex size-4 shrink-0 items-center justify-center overflow-hidden rounded-full bg-foreground/10 text-[9px] leading-none font-medium text-muted-foreground select-none";

export type TagSelectItem = {
    value: string;
    label: string;
    // A picture shown in the tag; the initial stands in without one.
    avatarUrl?: string;
    disabled?: boolean;
};

export type TagSelectProps = {
    items: readonly TagSelectItem[];
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (value: string[]) => void;
    placeholder?: string;
    size?: "default" | "md" | "lg";
    // Show a 16px avatar (or initial) inside each tag.
    avatars?: boolean;
    disabled?: boolean;
    name?: string;
    className?: string;
    "aria-label"?: string;
    "aria-invalid"?: boolean;
};
