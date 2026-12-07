import {
    fieldSizeClassNames,
    type SelectSize,
    selectContentClassName,
    selectGroupClassName,
    selectIconClassNames,
    selectItemClassName,
    selectItemIndicatorClassName,
    selectItemTextClassName,
    selectLabelClassName,
    selectListClassName,
    selectSeparatorClassName,
    selectTriggerClassName,
    selectValueClassName,
} from "@registry/styles/select";
import SelectScrollArrow, { SelectScrollListContext } from "@registry/styles/select-scroll-arrows";
import {
    SelectContent as SelectContentPrimitive,
    SelectGroup as SelectGroupPrimitive,
    SelectGroupLabel,
    SelectItemIndicator,
    SelectItem as SelectItemPrimitive,
    SelectItemText,
    SelectList,
    Select as SelectPrimitive,
    type SelectProps,
    SelectSeparator as SelectSeparatorPrimitive,
    SelectTrigger as SelectTriggerPrimitive,
    SelectValue as SelectValuePrimitive,
} from "@ui-sdk/react/select";
import { Check, ChevronDown } from "@untitledui/icons";
import { type ComponentProps, createContext, type ReactNode, useContext, useRef } from "react";
import { cn } from "@/lib/utils";

// Gantry passes plain class strings, so state functions are left out.
type Styled<Props> = Omit<Props, "className"> & { className?: string };

// The trigger and the list both read the size, so it is set once on Select.
const SelectSizeContext = createContext<SelectSize>("default");

function Select<Value = string, Multiple extends boolean | undefined = false>(
    props: SelectProps<Value, Multiple> & { size?: SelectSize },
) {
    const { size = "default", ...selectProps } = props;

    // Taking size off loses the union UI SDK discriminates on multiple, so it is restored here.
    return (
        <SelectSizeContext.Provider value={size}>
            <SelectPrimitive<Value, Multiple> {...(selectProps as SelectProps<Value, Multiple>)} />
        </SelectSizeContext.Provider>
    );
}

function SelectGroup({ className, ...props }: Styled<ComponentProps<typeof SelectGroupPrimitive>>) {
    return <SelectGroupPrimitive className={cn(selectGroupClassName, className)} {...props} />;
}

function SelectValue({ className, ...props }: Styled<ComponentProps<typeof SelectValuePrimitive>>) {
    return <SelectValuePrimitive className={cn(selectValueClassName, className)} {...props} />;
}

function SelectTrigger({
    className,
    size,
    children,
    ...props
}: Styled<ComponentProps<typeof SelectTriggerPrimitive>> & {
    size?: SelectSize;
    children?: ReactNode;
}) {
    const contextSize = useContext(SelectSizeContext);
    const triggerSize = size ?? contextSize;

    return (
        <SelectTriggerPrimitive
            data-size={triggerSize}
            className={cn(selectTriggerClassName, fieldSizeClassNames[triggerSize], className)}
            {...props}
        >
            {children}
            <ChevronDown aria-hidden="true" className={selectIconClassNames[triggerSize]} />
        </SelectTriggerPrimitive>
    );
}

function SelectContent({
    className,
    children,
    side = "bottom",
    sideOffset = 4,
    align = "center",
    alignItemWithTrigger = false,
    ...props
}: Styled<ComponentProps<typeof SelectContentPrimitive>> & { children?: ReactNode }) {
    const size = useContext(SelectSizeContext);
    const listRef = useRef<HTMLDivElement>(null);

    return (
        <SelectContentPrimitive
            data-size={size}
            side={side}
            sideOffset={sideOffset}
            align={align}
            alignItemWithTrigger={alignItemWithTrigger}
            className={cn(selectContentClassName(size), className)}
            {...props}
        >
            <SelectScrollListContext value={listRef}>
                <SelectScrollUpButton />
                <SelectList ref={listRef} className={selectListClassName}>
                    {children}
                </SelectList>
                <SelectScrollDownButton />
            </SelectScrollListContext>
        </SelectContentPrimitive>
    );
}

function SelectLabel({ className, ...props }: Styled<ComponentProps<typeof SelectGroupLabel>>) {
    return <SelectGroupLabel className={cn(selectLabelClassName, className)} {...props} />;
}

function SelectItem({
    className,
    children,
    ...props
}: Styled<ComponentProps<typeof SelectItemPrimitive>> & { children?: ReactNode }) {
    const size = useContext(SelectSizeContext);

    return (
        <SelectItemPrimitive className={cn(selectItemClassName(size), className)} {...props}>
            <SelectItemText className={selectItemTextClassName}>{children}</SelectItemText>
            <SelectItemIndicator className={selectItemIndicatorClassName}>
                <Check />
            </SelectItemIndicator>
        </SelectItemPrimitive>
    );
}

function SelectSeparator({
    className,
    ...props
}: Styled<ComponentProps<typeof SelectSeparatorPrimitive>>) {
    return (
        <SelectSeparatorPrimitive className={cn(selectSeparatorClassName, className)} {...props} />
    );
}

// UI SDK's own arrows glide; these step a row at a time, as shadcn's do.
function SelectScrollUpButton({ className }: { className?: string }) {
    return <SelectScrollArrow direction="up" className={className} />;
}

function SelectScrollDownButton({ className }: { className?: string }) {
    return <SelectScrollArrow direction="down" className={className} />;
}

export {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectScrollDownButton,
    SelectScrollUpButton,
    SelectSeparator,
    SelectTrigger,
    SelectValue,
};
