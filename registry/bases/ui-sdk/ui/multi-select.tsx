import { Button } from "@registry/bases/ui-sdk/ui/button";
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
import {
    SelectContent,
    SelectEmpty,
    SelectInput,
    SelectItem,
    SelectItemIndicator,
    SelectItemText,
    SelectList,
    Select as SelectPrimitive,
    SelectTrigger,
} from "@ui-sdk/react/select";
import { Check, ChevronDown, SearchLg } from "@untitledui/icons";
import { useState } from "react";
import { cn } from "@/lib/utils";

// UI SDK's multiple Select with a search row and a Reset / Select all footer. Choosing a row
// toggles it and keeps the list open; the search clears when the list closes.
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

    function commit(next: string[]) {
        if (valueProp === undefined) setOwnValue(next);
        onValueChange?.(next);
    }

    return (
        <SelectPrimitive<string, true>
            multiple
            value={value}
            onValueChange={(next) => commit(next)}
            disabled={disabled}
            name={name}
            filter="contains"
        >
            <SelectTrigger
                id={id}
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
            </SelectTrigger>
            <SelectContent
                data-size={size}
                side="bottom"
                sideOffset={4}
                alignItemWithTrigger={false}
                className={multiSelectContentClassName}
            >
                <div
                    // UI SDK focuses the highlighted option on open; the search field is the
                    // first stop, as on Base UI, so it takes focus once the list has opened.
                    ref={(element) => {
                        if (!element) return;
                        const input = element.querySelector("input");
                        const timer = window.setTimeout(() => input?.focus(), 50);
                        return () => window.clearTimeout(timer);
                    }}
                    className={multiSelectSearchClassName(size)}
                >
                    <SearchLg aria-hidden="true" />
                    <SelectInput
                        aria-label={searchPlaceholder}
                        placeholder={searchPlaceholder}
                        className={multiSelectSearchInputClassName}
                    />
                </div>
                <SelectEmpty className={multiSelectEmptyClassName}>
                    <span className={multiSelectEmptyTitleClassName}>No results found</span>
                    <span className={multiSelectEmptyDescriptionClassName}>
                        Try a different search.
                    </span>
                </SelectEmpty>
                <SelectList className={multiSelectListClassName(size)}>
                    {items.map((item) => (
                        <SelectItem
                            key={item.value}
                            value={item.value}
                            label={item.label}
                            disabled={item.disabled}
                            className={multiSelectItemClassName(size)}
                        >
                            <SelectItemText className={multiSelectItemTextClassName}>
                                {item.label}
                            </SelectItemText>
                            <SelectItemIndicator className={multiSelectItemIndicatorClassName}>
                                <Check />
                            </SelectItemIndicator>
                        </SelectItem>
                    ))}
                </SelectList>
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
            </SelectContent>
        </SelectPrimitive>
    );
}

export { MultiSelect };
export type { MultiSelectProps };
