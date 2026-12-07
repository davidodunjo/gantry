import {
    Combobox,
    ComboboxChip,
    ComboboxChips,
    ComboboxChipsInput,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxItem,
    ComboboxList,
    ComboboxValue,
} from "@registry/bases/ui-sdk/ui/combobox";
import type { TagSelectProps } from "@registry/styles/tag-select";
import { TagSelectAvatar } from "@registry/styles/tag-select-parts";
import { cn } from "@/lib/utils";

// A multiple Combobox whose field holds the chosen items as tags. Rows already chosen stay in the
// list with their check; Backspace in the empty field removes the last tag.
function TagSelect({
    items,
    value,
    defaultValue,
    onValueChange,
    placeholder = "Search",
    size = "default",
    avatars = false,
    disabled,
    name,
    className,
    "aria-label": ariaLabel,
    "aria-invalid": invalid,
}: TagSelectProps) {
    const byValue = new Map(items.map((item) => [item.value, item]));

    return (
        <Combobox<string, true>
            multiple
            size={size}
            value={value}
            defaultValue={defaultValue}
            onValueChange={(next) => onValueChange?.(next)}
            itemToLabel={(item) => byValue.get(item)?.label ?? item}
            disabled={disabled}
            name={name}
        >
            <ComboboxChips
                aria-invalid={invalid || undefined}
                className={cn(size === "default" && "has-[button]:py-1.5", className)}
            >
                <ComboboxValue>
                    {(state) =>
                        (state.value as string[]).map((entry) => {
                            const item = byValue.get(entry);
                            return (
                                <ComboboxChip key={entry} value={entry}>
                                    {avatars && item && <TagSelectAvatar item={item} />}
                                    {item?.label ?? entry}
                                </ComboboxChip>
                            );
                        })
                    }
                </ComboboxValue>
                <ComboboxChipsInput aria-label={ariaLabel} placeholder={placeholder} />
            </ComboboxChips>
            <ComboboxContent>
                <ComboboxEmpty>No results found.</ComboboxEmpty>
                <ComboboxList>
                    {items.map((item) => (
                        <ComboboxItem key={item.value} value={item.value} disabled={item.disabled}>
                            {item.label}
                        </ComboboxItem>
                    ))}
                </ComboboxList>
            </ComboboxContent>
        </Combobox>
    );
}

export { TagSelect };
export type { TagSelectProps };
