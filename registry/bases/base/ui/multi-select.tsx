import { Combobox } from "@base-ui/react/combobox";
import { Button } from "@registry/bases/base/ui/button";
import {
    defaultFormatCount,
    type MultiSelectProps,
    multiSelectContentClassName,
    multiSelectCountClassName,
    multiSelectEmptyClassName,
    multiSelectEmptyDescriptionClassName,
    multiSelectEmptyTitleClassName,
    multiSelectFooterClassName,
    multiSelectIconClassNames,
    multiSelectItemClassName,
    multiSelectItemIndicatorClassName,
    multiSelectItemTextClassName,
    multiSelectListClassName,
    multiSelectPlaceholderClassName,
    multiSelectSearchClassName,
    multiSelectSearchInputClassName,
    multiSelectSupportingTextClassName,
    multiSelectTriggerClassName,
    multiSelectTriggerSizeClassNames,
    multiSelectValueClassName,
} from "@registry/styles/multi-select";
import { Check, ChevronDown, SearchLg } from "@untitledui/icons";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

// Base UI has no searchable multiple Select, so this is its multiple Combobox with the search field
// inside the popup and a Select-style trigger: choosing a row toggles it and keeps the list open.
function MultiSelect({
    items,
    value: valueProp,
    defaultValue = [],
    onValueChange,
    placeholder = "Select",
    searchPlaceholder = "Search",
    supportingText,
    formatCount = defaultFormatCount,
    showFooter = true,
    size = "default",
    disabled,
    name,
    id,
    className,
    "aria-label": ariaLabel,
    "aria-invalid": invalid,
}: MultiSelectProps) {
    const [ownValue, setOwnValue] = useState(defaultValue);
    const value = valueProp ?? ownValue;
    const triggerRef = useRef<HTMLButtonElement>(null);
    const searchRef = useRef<HTMLInputElement>(null);
    const labels = new Map(items.map((item) => [item.value, item.label]));

    function commit(next: string[]) {
        if (valueProp === undefined) setOwnValue(next);
        onValueChange?.(next);
    }

    return (
        <Combobox.Root<string, true>
            multiple
            items={items.map((item) => item.value)}
            itemToStringLabel={(item) => labels.get(item) ?? item}
            value={value}
            onValueChange={(next) => commit(next)}
            // Keep the search while rows are toggled, as Untitled does; it still clears on close.
            onInputValueChange={(_, details) => {
                if (details.isItemPress) details.cancel();
            }}
            disabled={disabled}
            name={name}
        >
            <Combobox.Trigger
                ref={triggerRef}
                id={id}
                data-slot="multi-select-trigger"
                data-size={size}
                aria-label={ariaLabel}
                aria-invalid={invalid || undefined}
                className={cn(
                    multiSelectTriggerClassName,
                    multiSelectTriggerSizeClassNames[size],
                    className,
                )}
            >
                <span className={multiSelectValueClassName}>
                    {value.length ? (
                        <>
                            <span className={multiSelectCountClassName}>
                                {formatCount(value.length)}
                            </span>
                            {supportingText && (
                                <span className={multiSelectSupportingTextClassName}>
                                    {supportingText}
                                </span>
                            )}
                        </>
                    ) : (
                        <span className={multiSelectPlaceholderClassName}>{placeholder}</span>
                    )}
                </span>
                <ChevronDown aria-hidden="true" className={multiSelectIconClassNames[size]} />
            </Combobox.Trigger>
            <Combobox.Portal>
                <Combobox.Positioner
                    side="bottom"
                    sideOffset={4}
                    anchor={triggerRef}
                    className="isolate z-50"
                >
                    <Combobox.Popup
                        initialFocus={searchRef}
                        data-slot="multi-select-content"
                        data-size={size}
                        className={multiSelectContentClassName}
                    >
                        <div className={multiSelectSearchClassName(size)}>
                            <SearchLg aria-hidden="true" />
                            <Combobox.Input
                                ref={searchRef}
                                aria-label={searchPlaceholder}
                                placeholder={searchPlaceholder}
                                className={multiSelectSearchInputClassName}
                            />
                        </div>
                        <Combobox.Empty className={multiSelectEmptyClassName}>
                            <span className={multiSelectEmptyTitleClassName}>No results found</span>
                            <span className={multiSelectEmptyDescriptionClassName}>
                                Try a different search.
                            </span>
                        </Combobox.Empty>
                        <Combobox.List className={multiSelectListClassName(size)}>
                            {(item: string) => (
                                <Combobox.Item
                                    key={item}
                                    value={item}
                                    disabled={items.find((entry) => entry.value === item)?.disabled}
                                    className={multiSelectItemClassName(size)}
                                >
                                    <span className={multiSelectItemTextClassName}>
                                        {labels.get(item)}
                                    </span>
                                    <Combobox.ItemIndicator
                                        className={multiSelectItemIndicatorClassName}
                                    >
                                        <Check />
                                    </Combobox.ItemIndicator>
                                </Combobox.Item>
                            )}
                        </Combobox.List>
                        {showFooter && (
                            <div className={multiSelectFooterClassName}>
                                <Button variant="outline" size="xs" onClick={() => commit([])}>
                                    Reset
                                </Button>
                                <Button
                                    variant="outline"
                                    size="xs"
                                    onClick={() =>
                                        commit(
                                            items
                                                .filter((item) => !item.disabled)
                                                .map((item) => item.value),
                                        )
                                    }
                                >
                                    Select all
                                </Button>
                            </div>
                        )}
                    </Combobox.Popup>
                </Combobox.Positioner>
            </Combobox.Portal>
        </Combobox.Root>
    );
}

export { MultiSelect };
export type { MultiSelectProps };
