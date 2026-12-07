import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox";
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
import { Check, ChevronDown, SearchLg, XClose } from "@untitledui/icons";
import { createContext, type ReactNode, type RefObject, useContext, useRef } from "react";
import { cn } from "@/lib/utils";

// Gantry passes plain class strings, so state functions are left out.
type Styled<Props> = Omit<Props, "className"> & { className?: string };

// The field and the portalled list share the size, and the list opens against the whole field.
const ComboboxContext = createContext<{
    size: SelectSize;
    anchorRef: RefObject<HTMLDivElement | null>;
} | null>(null);

function useComboboxContext() {
    const context = useContext(ComboboxContext);
    if (!context) throw new Error("Combobox parts must be inside a Combobox.");
    return context;
}

function Combobox<Value, Multiple extends boolean | undefined = false>({
    size = "default",
    ...props
}: ComboboxPrimitive.Root.Props<Value, Multiple> & { size?: SelectSize }) {
    const anchorRef = useRef<HTMLDivElement | null>(null);

    return (
        <ComboboxContext.Provider value={{ size, anchorRef }}>
            <ComboboxPrimitive.Root {...props} />
        </ComboboxContext.Provider>
    );
}

function ComboboxValue(props: ComboboxPrimitive.Value.Props) {
    return <ComboboxPrimitive.Value data-slot="combobox-value" {...props} />;
}

function ComboboxTrigger({
    className,
    children,
    ...props
}: Styled<ComboboxPrimitive.Trigger.Props>) {
    return (
        <ComboboxPrimitive.Trigger
            data-slot="combobox-trigger"
            className={cn(comboboxFieldButtonClassName, className)}
            {...props}
        >
            {children ?? <ChevronDown />}
        </ComboboxPrimitive.Trigger>
    );
}

function ComboboxClear({ className, ...props }: Styled<ComboboxPrimitive.Clear.Props>) {
    return (
        <ComboboxPrimitive.Clear
            data-slot="combobox-clear"
            aria-label="Clear"
            className={cn(comboboxFieldButtonClassName, className)}
            {...props}
        >
            <XClose />
        </ComboboxPrimitive.Clear>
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
}: Styled<ComboboxPrimitive.Input.Props> & {
    showTrigger?: boolean;
    showClear?: boolean;
    // Untitled leads with a search icon. Pass null to leave it out.
    icon?: ReactNode;
}) {
    const { size, anchorRef } = useComboboxContext();

    return (
        <ComboboxPrimitive.InputGroup
            ref={anchorRef}
            data-slot="combobox-input-group"
            data-size={size}
            className={cn(comboboxFieldClassName, comboboxFieldSizeClassNames[size], className)}
        >
            {icon}
            <ComboboxPrimitive.Input
                data-slot="combobox-input"
                disabled={disabled}
                className={comboboxInputClassName}
                {...props}
            />
            {showClear && <ComboboxClear disabled={disabled} />}
            {showTrigger && <ComboboxTrigger disabled={disabled} />}
            {children}
        </ComboboxPrimitive.InputGroup>
    );
}

function ComboboxContent({
    className,
    side = "bottom",
    sideOffset = 4,
    align = "start",
    alignOffset = 0,
    anchor,
    ...props
}: Styled<ComboboxPrimitive.Popup.Props> &
    Pick<
        ComboboxPrimitive.Positioner.Props,
        "side" | "align" | "sideOffset" | "alignOffset" | "anchor"
    >) {
    const { size, anchorRef } = useComboboxContext();

    return (
        <ComboboxPrimitive.Portal>
            <ComboboxPrimitive.Positioner
                side={side}
                sideOffset={sideOffset}
                align={align}
                alignOffset={alignOffset}
                anchor={anchor ?? anchorRef}
                className="isolate z-50"
            >
                <ComboboxPrimitive.Popup
                    data-slot="combobox-content"
                    data-size={size}
                    className={cn(selectScrollingPopupClassName(size), className)}
                    {...props}
                />
            </ComboboxPrimitive.Positioner>
        </ComboboxPrimitive.Portal>
    );
}

function ComboboxList({ className, ...props }: Styled<ComboboxPrimitive.List.Props>) {
    return (
        <ComboboxPrimitive.List
            data-slot="combobox-list"
            className={cn(comboboxListClassName, className)}
            {...props}
        />
    );
}

function ComboboxItem({ className, children, ...props }: Styled<ComboboxPrimitive.Item.Props>) {
    const { size } = useComboboxContext();

    return (
        <ComboboxPrimitive.Item
            data-slot="combobox-item"
            className={cn(selectItemClassName(size), className)}
            {...props}
        >
            <span className={selectItemTextClassName}>{children}</span>
            <ComboboxPrimitive.ItemIndicator className={selectItemIndicatorClassName}>
                <Check />
            </ComboboxPrimitive.ItemIndicator>
        </ComboboxPrimitive.Item>
    );
}

function ComboboxGroup({ className, ...props }: Styled<ComboboxPrimitive.Group.Props>) {
    return (
        <ComboboxPrimitive.Group
            data-slot="combobox-group"
            className={cn(selectGroupClassName, className)}
            {...props}
        />
    );
}

function ComboboxLabel({ className, ...props }: Styled<ComboboxPrimitive.GroupLabel.Props>) {
    return (
        <ComboboxPrimitive.GroupLabel
            data-slot="combobox-label"
            className={cn(selectLabelClassName, className)}
            {...props}
        />
    );
}

function ComboboxCollection(props: ComboboxPrimitive.Collection.Props) {
    return <ComboboxPrimitive.Collection data-slot="combobox-collection" {...props} />;
}

function ComboboxEmpty({ className, ...props }: Styled<ComboboxPrimitive.Empty.Props>) {
    return (
        <ComboboxPrimitive.Empty
            data-slot="combobox-empty"
            className={cn(comboboxEmptyClassName, className)}
            {...props}
        />
    );
}

function ComboboxSeparator({ className, ...props }: Styled<ComboboxPrimitive.Separator.Props>) {
    return (
        <ComboboxPrimitive.Separator
            data-slot="combobox-separator"
            className={cn(selectSeparatorClassName, className)}
            {...props}
        />
    );
}

function ComboboxChips({ className, ...props }: Styled<ComboboxPrimitive.Chips.Props>) {
    const { size, anchorRef } = useComboboxContext();

    return (
        <ComboboxPrimitive.Chips
            ref={anchorRef}
            data-slot="combobox-chips"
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
}: Styled<ComboboxPrimitive.Chip.Props> & { showRemove?: boolean }) {
    return (
        <ComboboxPrimitive.Chip
            data-slot="combobox-chip"
            className={cn(comboboxChipClassName, className)}
            {...props}
        >
            {children}
            {showRemove && (
                <ComboboxPrimitive.ChipRemove
                    data-slot="combobox-chip-remove"
                    aria-label="Remove"
                    className={comboboxChipRemoveClassName}
                >
                    <XClose />
                </ComboboxPrimitive.ChipRemove>
            )}
        </ComboboxPrimitive.Chip>
    );
}

function ComboboxChipsInput({ className, ...props }: Styled<ComboboxPrimitive.Input.Props>) {
    return (
        <ComboboxPrimitive.Input
            data-slot="combobox-chip-input"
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
