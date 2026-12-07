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
} from "@registry/bases/base/ui/combobox";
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
            items={items.map((item) => item.value)}
            itemToStringLabel={(item) => byValue.get(item)?.label ?? item}
            value={value}
            defaultValue={defaultValue}
            onValueChange={(next) => onValueChange?.(next)}
            disabled={disabled}
            name={name}
        >
            <ComboboxChips
                aria-invalid={invalid || undefined}
                className={cn(size === "default" && "has-[button]:py-1.5", className)}
            >
                <ComboboxValue>
                    {(selected: string[]) =>
                        selected.map((entry) => {
                            const item = byValue.get(entry);
                            return (
                                <ComboboxChip key={entry}>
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
                    {(entry: string) => (
                        <ComboboxItem
                            key={entry}
                            value={entry}
                            disabled={byValue.get(entry)?.disabled}
                        >
                            {byValue.get(entry)?.label ?? entry}
                        </ComboboxItem>
                    )}
                </ComboboxList>
            </ComboboxContent>
        </Combobox>
    );
}

export { TagSelect };
export type { TagSelectProps };
