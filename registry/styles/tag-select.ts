import type { SelectSize } from "@registry/styles/select";

export { selectSizeNames as tagSelectSizeNames } from "@registry/styles/select";

export const tagSelectAvatarClassName =
    "-ms-1 flex size-4 shrink-0 items-center justify-center overflow-hidden rounded-full bg-foreground/10 text-[9px] leading-none font-medium text-muted-foreground select-none";

export type TagSelectItem = {
    value: string;
    label: string;
    avatarUrl?: string;
    disabled?: boolean;
};

export type TagSelectProps = {
    items: readonly TagSelectItem[];
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (value: string[]) => void;
    placeholder?: string;
    size?: SelectSize;
    avatars?: boolean;
    disabled?: boolean;
    name?: string;
    className?: string;
    "aria-label"?: string;
    "aria-invalid"?: boolean;
};
