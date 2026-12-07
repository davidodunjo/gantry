import {
    comboboxChipClassName,
    comboboxChipRemoveClassName,
    comboboxChipsClassName,
    comboboxChipsInputClassName,
    comboboxEmptyClassName,
    comboboxFieldButtonClassName,
    comboboxFieldClassName,
    comboboxFieldSizeClassNames,
    comboboxInputClassName,
    comboboxListClassName,
} from "@registry/styles/combobox";
import {
    type SelectSize,
    selectScrollingPopupClassName,
    selectGroupClassName,
    selectItemClassName,
    selectItemIndicatorClassName,
    selectItemTextClassName,
    selectLabelClassName,
    selectSeparatorClassName,
} from "@registry/styles/select";
import {
    ComboboxChip as ComboboxChipPrimitive,
    ComboboxChipRemove,
    ComboboxChips as ComboboxChipsPrimitive,
    ComboboxClear as ComboboxClearPrimitive,
    ComboboxContent as ComboboxContentPrimitive,
    ComboboxEmpty as ComboboxEmptyPrimitive,
    ComboboxGroupLabel,
    ComboboxGroup as ComboboxGroupPrimitive,
    ComboboxInput as ComboboxInputPrimitive,
    ComboboxItemIndicator,
    ComboboxItem as ComboboxItemPrimitive,
    ComboboxItems,
    ComboboxItemText,
    ComboboxList as ComboboxListPrimitive,
    Combobox as ComboboxPrimitive,
    type ComboboxProps,
    ComboboxSeparator as ComboboxSeparatorPrimitive,
    ComboboxTrigger as ComboboxTriggerPrimitive,
    ComboboxValue as ComboboxValuePrimitive,
} from "@ui-sdk/react/combobox";
import { Check, ChevronDown, SearchLg, XClose } from "@untitledui/icons";
import {
    type ComponentProps,
    createContext,
    type ReactNode,
    type RefObject,
    useContext,
    useMemo,
    useRef,
} from "react";
import { cn } from "@/lib/utils";

// Gantry passes plain class strings, so state functions are left out.
type Styled<Props> = Omit<Props, "className"> & { className?: string };

// The field and the list share the size, and the list opens against the whole field.
const ComboboxContext = createContext<{
    size: SelectSize;
    anchorRef: RefObject<HTMLDivElement | null>;
} | null>(null);

function useComboboxContext() {
    const context = useContext(ComboboxContext);
    if (!context) throw new Error("Combobox parts must be inside a Combobox.");
    return context;
}

function Combobox<Value = string, Multiple extends boolean | undefined = false>(
    props: ComboboxProps<Value, Multiple> & { size?: SelectSize },
) {
    const { size = "default", ...comboboxProps } = props;
    const anchorRef = useRef<HTMLDivElement | null>(null);

    // Taking size off loses the union UI SDK discriminates on multiple, so it is restored here.
    return (
        <ComboboxContext.Provider value={{ size, anchorRef }}>
            <ComboboxPrimitive<Value, Multiple>
                {...(comboboxProps as ComboboxProps<Value, Multiple>)}
            />
        </ComboboxContext.Provider>
    );
}

function ComboboxValue(props: ComponentProps<typeof ComboboxValuePrimitive>) {
    return <ComboboxValuePrimitive {...props} />;
}

function ComboboxTrigger({
    className,
    children,
    ...props
}: Styled<ComponentProps<typeof ComboboxTriggerPrimitive>> & { children?: ReactNode }) {
    return (
        <ComboboxTriggerPrimitive
            className={cn(comboboxFieldButtonClassName, className)}
            {...props}
        >
            {children ?? <ChevronDown />}
        </ComboboxTriggerPrimitive>
    );
}

function ComboboxClear({
    className,
    ...props
}: Styled<ComponentProps<typeof ComboboxClearPrimitive>>) {
    return (
        <ComboboxClearPrimitive
            aria-label="Clear"
            className={cn(comboboxFieldButtonClassName, className)}
            {...props}
        >
            <XClose />
        </ComboboxClearPrimitive>
    );
}

function ComboboxInput({
    className,
    children,
    disabled = false,
    showTrigger = false,
    showClear = false,
    icon = <SearchLg />,
    ...props
}: Styled<ComponentProps<typeof ComboboxInputPrimitive>> & {
    children?: ReactNode;
    showTrigger?: boolean;
    showClear?: boolean;
    // Untitled leads with a search icon. Pass null to leave it out.
    icon?: ReactNode;
}) {
    const { size, anchorRef } = useComboboxContext();

    return (
        <div
            ref={anchorRef}
            data-slot="combobox-input-group"
            data-size={size}
            className={cn(comboboxFieldClassName, comboboxFieldSizeClassNames[size], className)}
        >
            {icon}
            <ComboboxInputPrimitive
                disabled={disabled}
                className={comboboxInputClassName}
                {...props}
            />
            {showClear && <ComboboxClear disabled={disabled} />}
            {showTrigger && <ComboboxTrigger disabled={disabled} />}
            {children}
        </div>
    );
}

function ComboboxContent({
    className,
    side = "bottom",
    sideOffset = 4,
    align = "start",
    anchor,
    ...props
}: Styled<ComponentProps<typeof ComboboxContentPrimitive>>) {
    const { size, anchorRef } = useComboboxContext();
    // UI SDK reads the anchor's box on every check, so the field is passed as a live rectangle.
    const fieldAnchor = useMemo(
        () => ({
            getBoundingClientRect: () =>
                anchorRef.current?.getBoundingClientRect() ?? new DOMRect(),
        }),
        [anchorRef],
    );

    return (
        <ComboboxContentPrimitive
            data-size={size}
            side={side}
            sideOffset={sideOffset}
            align={align}
            anchor={anchor ?? fieldAnchor}
            className={cn(selectScrollingPopupClassName(size), className)}
            {...props}
        />
    );
}

function ComboboxList({
    className,
    ...props
}: Styled<ComponentProps<typeof ComboboxListPrimitive>>) {
    return <ComboboxListPrimitive className={cn(comboboxListClassName, className)} {...props} />;
}

function ComboboxItem({
    className,
    children,
    ...props
}: Styled<ComponentProps<typeof ComboboxItemPrimitive>> & { children?: ReactNode }) {
    const { size } = useComboboxContext();

    return (
        <ComboboxItemPrimitive className={cn(selectItemClassName(size), className)} {...props}>
            <ComboboxItemText className={selectItemTextClassName}>{children}</ComboboxItemText>
            <ComboboxItemIndicator className={selectItemIndicatorClassName}>
                <Check />
            </ComboboxItemIndicator>
        </ComboboxItemPrimitive>
    );
}

function ComboboxGroup({
    className,
    ...props
}: Styled<ComponentProps<typeof ComboboxGroupPrimitive>>) {
    return <ComboboxGroupPrimitive className={cn(selectGroupClassName, className)} {...props} />;
}

function ComboboxLabel({ className, ...props }: Styled<ComponentProps<typeof ComboboxGroupLabel>>) {
    return <ComboboxGroupLabel className={cn(selectLabelClassName, className)} {...props} />;
}

// UI SDK's Items part renders the filtered items, as Base UI's Collection does.
function ComboboxCollection(props: ComponentProps<typeof ComboboxItems>) {
    return <ComboboxItems {...props} />;
}

function ComboboxEmpty({
    className,
    ...props
}: Styled<ComponentProps<typeof ComboboxEmptyPrimitive>>) {
    return <ComboboxEmptyPrimitive className={cn(comboboxEmptyClassName, className)} {...props} />;
}

function ComboboxSeparator({
    className,
    ...props
}: Styled<ComponentProps<typeof ComboboxSeparatorPrimitive>>) {
    return (
        <ComboboxSeparatorPrimitive
            className={cn(selectSeparatorClassName, className)}
            {...props}
        />
    );
}

function ComboboxChips({
    className,
    ...props
}: Styled<ComponentProps<typeof ComboboxChipsPrimitive>>) {
    const { size, anchorRef } = useComboboxContext();

    return (
        <ComboboxChipsPrimitive
            ref={anchorRef}
            className={cn(
                comboboxFieldClassName,
                comboboxFieldSizeClassNames[size],
                comboboxChipsClassName,
                className,
            )}
            {...props}
        />
    );
}

function ComboboxChip({
    className,
    children,
    showRemove = true,
    ...props
}: Styled<ComponentProps<typeof ComboboxChipPrimitive>> & {
    children?: ReactNode;
    showRemove?: boolean;
}) {
    return (
        <ComboboxChipPrimitive className={cn(comboboxChipClassName, className)} {...props}>
            {children}
            {showRemove && (
                <ComboboxChipRemove aria-label="Remove" className={comboboxChipRemoveClassName}>
                    <XClose />
                </ComboboxChipRemove>
            )}
        </ComboboxChipPrimitive>
    );
}

function ComboboxChipsInput({
    className,
    ...props
}: Styled<ComponentProps<typeof ComboboxInputPrimitive>>) {
    return (
        <ComboboxInputPrimitive
            className={cn(comboboxInputClassName, comboboxChipsInputClassName, className)}
            {...props}
        />
    );
}

// The list anchors to the field on its own; this stays for code written for shadcn.
function useComboboxAnchor() {
    return useRef<HTMLDivElement | null>(null);
}

export {
    Combobox,
    ComboboxChip,
    ComboboxChips,
    ComboboxChipsInput,
    ComboboxClear,
    ComboboxCollection,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxGroup,
    ComboboxInput,
    ComboboxItem,
    ComboboxLabel,
    ComboboxList,
    ComboboxSeparator,
    ComboboxTrigger,
    ComboboxValue,
    useComboboxAnchor,
};
