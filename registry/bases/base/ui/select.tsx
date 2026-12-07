import { Select as SelectPrimitive } from "@base-ui/react/select";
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
    selectScrollDownButtonClassName,
    selectScrollUpButtonClassName,
    selectSeparatorClassName,
    selectTriggerClassName,
    selectValueClassName,
} from "@registry/styles/select";
import { Check, ChevronDown, ChevronUp } from "@untitledui/icons";
import { type ComponentProps, createContext, useContext } from "react";
import { cn } from "@/lib/utils";

// Gantry passes plain class strings, so state functions are left out.
type Styled<Props> = Omit<Props, "className"> & { className?: string };

// The trigger and the portalled list both read the size, so it is set once on Select.
const SelectSizeContext = createContext<SelectSize>("default");

function Select<Value, Multiple extends boolean | undefined = false>({
    size = "default",
    ...props
}: SelectPrimitive.Root.Props<Value, Multiple> & { size?: SelectSize }) {
    return (
        <SelectSizeContext.Provider value={size}>
            <SelectPrimitive.Root {...props} />
        </SelectSizeContext.Provider>
    );
}

function SelectGroup({ className, ...props }: Styled<SelectPrimitive.Group.Props>) {
    return (
        <SelectPrimitive.Group
            data-slot="select-group"
            className={cn(selectGroupClassName, className)}
            {...props}
        />
    );
}

function SelectValue({ className, ...props }: Styled<SelectPrimitive.Value.Props>) {
    return (
        <SelectPrimitive.Value
            data-slot="select-value"
            className={cn(selectValueClassName, className)}
            {...props}
        />
    );
}

function SelectTrigger({
    className,
    size,
    children,
    ...props
}: Styled<SelectPrimitive.Trigger.Props> & { size?: SelectSize }) {
    const contextSize = useContext(SelectSizeContext);
    const triggerSize = size ?? contextSize;

    return (
        <SelectPrimitive.Trigger
            data-slot="select-trigger"
            data-size={triggerSize}
            className={cn(selectTriggerClassName, fieldSizeClassNames[triggerSize], className)}
            {...props}
        >
            {children}
            <SelectPrimitive.Icon
                render={<ChevronDown className={selectIconClassNames[triggerSize]} />}
            />
        </SelectPrimitive.Trigger>
    );
}

function SelectContent({
    className,
    children,
    side = "bottom",
    sideOffset = 4,
    align = "center",
    alignOffset = 0,
    alignItemWithTrigger = false,
    ...props
}: Styled<SelectPrimitive.Popup.Props> &
    Pick<
        SelectPrimitive.Positioner.Props,
        "align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger"
    >) {
    const size = useContext(SelectSizeContext);

    return (
        <SelectPrimitive.Portal>
            <SelectPrimitive.Positioner
                side={side}
                sideOffset={sideOffset}
                align={align}
                alignOffset={alignOffset}
                alignItemWithTrigger={alignItemWithTrigger}
                className="isolate z-50"
            >
                <SelectPrimitive.Popup
                    data-slot="select-content"
                    data-size={size}
                    className={cn(selectContentClassName(size), className)}
                    {...props}
                >
                    <SelectScrollUpButton />
                    <SelectPrimitive.List className={selectListClassName}>
                        {children}
                    </SelectPrimitive.List>
                    <SelectScrollDownButton />
                </SelectPrimitive.Popup>
            </SelectPrimitive.Positioner>
        </SelectPrimitive.Portal>
    );
}

function SelectLabel({ className, ...props }: Styled<SelectPrimitive.GroupLabel.Props>) {
    return (
        <SelectPrimitive.GroupLabel
            data-slot="select-label"
            className={cn(selectLabelClassName, className)}
            {...props}
        />
    );
}

function SelectItem({ className, children, ...props }: Styled<SelectPrimitive.Item.Props>) {
    const size = useContext(SelectSizeContext);

    return (
        <SelectPrimitive.Item
            data-slot="select-item"
            className={cn(selectItemClassName(size), className)}
            {...props}
        >
            <SelectPrimitive.ItemText className={selectItemTextClassName}>
                {children}
            </SelectPrimitive.ItemText>
            <SelectPrimitive.ItemIndicator className={selectItemIndicatorClassName}>
                <Check />
            </SelectPrimitive.ItemIndicator>
        </SelectPrimitive.Item>
    );
}

function SelectSeparator({ className, ...props }: Styled<SelectPrimitive.Separator.Props>) {
    return (
        <SelectPrimitive.Separator
            data-slot="select-separator"
            className={cn(selectSeparatorClassName, className)}
            {...props}
        />
    );
}

function SelectScrollUpButton({
    className,
    ...props
}: Styled<ComponentProps<typeof SelectPrimitive.ScrollUpArrow>>) {
    return (
        <SelectPrimitive.ScrollUpArrow
            data-slot="select-scroll-up-button"
            className={cn(selectScrollUpButtonClassName, className)}
            {...props}
        >
            <ChevronUp />
        </SelectPrimitive.ScrollUpArrow>
    );
}

function SelectScrollDownButton({
    className,
    ...props
}: Styled<ComponentProps<typeof SelectPrimitive.ScrollDownArrow>>) {
    return (
        <SelectPrimitive.ScrollDownArrow
            data-slot="select-scroll-down-button"
            className={cn(selectScrollDownButtonClassName, className)}
            {...props}
        >
            <ChevronDown />
        </SelectPrimitive.ScrollDownArrow>
    );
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
