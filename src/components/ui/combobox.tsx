import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox";
import { Check, ChevronDown, SearchLg, XClose } from "@untitledui/icons";
import { cva } from "class-variance-authority";
import { cn } from "cn";
import { type ComponentPropsWithRef, createContext, use, useRef } from "react";
import { listItemClassName, listLabelClassName } from "@/components/ui/list-item";

type ComboboxSize = "default" | "md" | "lg";

const ComboboxSizeContext = createContext<ComboboxSize>("default");

function Combobox<Value, Multiple extends boolean | undefined = false>({
    size = "default",
    ...props
}: ComboboxPrimitive.Root.Props<Value, Multiple> & { size?: ComboboxSize }) {
    return (
        <ComboboxSizeContext value={size}>
            <ComboboxPrimitive.Root {...props} />
        </ComboboxSizeContext>
    );
}

function ComboboxValue({ ...props }: ComboboxPrimitive.Value.Props) {
    return <ComboboxPrimitive.Value data-slot="combobox-value" {...props} />;
}

function ComboboxTrigger({ className, children, ...props }: ComboboxPrimitive.Trigger.Props) {
    return (
        <ComboboxPrimitive.Trigger
            data-slot="combobox-trigger"
            className={cn(
                "group/combobox-trigger flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-foreground/40 transition-colors duration-feedback ease-feedback hover:text-foreground/55 focus-visible:outline-2 focus-visible:outline-ring disabled:pointer-events-none",
                className,
            )}
            {...props}
        >
            {children}
            <ChevronDown className="size-4 stroke-[2.25px] transition-transform duration-quick ease-standard group-data-popup-open/combobox-trigger:rotate-180" />
        </ComboboxPrimitive.Trigger>
    );
}

function ComboboxClear({ className, ...props }: ComboboxPrimitive.Clear.Props) {
    return (
        <ComboboxPrimitive.Clear
            data-slot="combobox-clear"
            aria-label="Clear"
            className={cn(
                "flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-foreground/40 transition-colors duration-feedback ease-feedback hover:text-foreground/55 focus-visible:outline-2 focus-visible:outline-ring",
                className,
            )}
            {...props}
        >
            <XClose className="size-4 stroke-[2.25px]" />
        </ComboboxPrimitive.Clear>
    );
}

const comboboxInputVariants = cva(
    "flex w-full min-w-0 items-center gap-2 rounded-lg bg-card text-foreground shadow-xs ring-1 ring-input transition-shadow duration-feedback ease-feedback ring-inset focus-within:ring-2 focus-within:ring-ring has-disabled:cursor-not-allowed has-disabled:bg-secondary has-disabled:text-muted-foreground has-aria-invalid:ring-destructive/40 has-aria-invalid:focus-within:ring-destructive [&>svg]:pointer-events-none [&>svg]:shrink-0 [&>svg]:text-foreground/40",
    {
        variants: {
            size: {
                default: "h-9 ps-3 pe-1 text-sm [&>svg]:size-4 [&>svg]:stroke-[2.25px]",
                md: "h-10 ps-3 pe-1.5 text-base [&>svg]:size-5",
                lg: "h-11 ps-3.5 pe-2 text-base [&>svg]:size-5",
            },
        },
        defaultVariants: {
            size: "default",
        },
    },
);

function ComboboxInput({
    className,
    children,
    disabled = false,
    showTrigger = true,
    showClear = false,
    ...props
}: ComboboxPrimitive.Input.Props & { showTrigger?: boolean; showClear?: boolean }) {
    const size = use(ComboboxSizeContext);

    return (
        <ComboboxPrimitive.InputGroup
            data-slot="combobox-input"
            data-size={size}
            className={cn(comboboxInputVariants({ size }), className)}
        >
            <SearchLg aria-hidden="true" />
            <ComboboxPrimitive.Input
                disabled={disabled}
                className="h-full min-w-0 flex-1 bg-transparent font-medium outline-none placeholder:font-normal placeholder:text-muted-foreground disabled:cursor-not-allowed"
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
}: ComboboxPrimitive.Popup.Props &
    Pick<
        ComboboxPrimitive.Positioner.Props,
        "side" | "align" | "sideOffset" | "alignOffset" | "anchor"
    >) {
    const size = use(ComboboxSizeContext);

    return (
        <ComboboxPrimitive.Portal>
            <ComboboxPrimitive.Positioner
                side={side}
                sideOffset={sideOffset}
                align={align}
                alignOffset={alignOffset}
                anchor={anchor}
                className="isolate z-50"
            >
                <ComboboxPrimitive.Popup
                    data-slot="combobox-content"
                    data-list-size={size}
                    className={cn(
                        "group/combobox-content data-[side=bottom]:slide-in-from-top-0.5 data-[side=top]:slide-in-from-bottom-0.5 relative max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) overflow-hidden rounded-lg bg-popover text-popover-foreground shadow-lg ring-1 ring-border outline-none data-open:animate-in data-open:duration-quick data-open:ease-standard data-open:fade-in-0 data-closed:animate-out data-closed:duration-feedback data-closed:ease-leave data-closed:fade-out-0",
                        className,
                    )}
                    {...props}
                />
            </ComboboxPrimitive.Positioner>
        </ComboboxPrimitive.Portal>
    );
}

function ComboboxList({ className, ...props }: ComboboxPrimitive.List.Props) {
    return (
        <ComboboxPrimitive.List
            data-slot="combobox-list"
            className={cn(
                "flex max-h-[min(--spacing(64),var(--available-height))] scroll-py-1 flex-col overflow-y-auto overscroll-contain p-1 data-empty:p-0",
                className,
            )}
            {...props}
        />
    );
}

function ComboboxItem({ className, children, ...props }: ComboboxPrimitive.Item.Props) {
    return (
        <ComboboxPrimitive.Item
            data-slot="combobox-item"
            className={cn(
                listItemClassName,
                "shrink-0 text-foreground data-selected:bg-accent [&_span]:font-normal [&_span]:text-muted-foreground",
                className,
            )}
            {...props}
        >
            {children}
            <ComboboxPrimitive.ItemIndicator
                render={<span data-slot="combobox-item-indicator" className="ms-auto flex" />}
            >
                <Check className="stroke-[2.25px] text-primary" />
            </ComboboxPrimitive.ItemIndicator>
        </ComboboxPrimitive.Item>
    );
}

function ComboboxGroup({ className, ...props }: ComboboxPrimitive.Group.Props) {
    return (
        <ComboboxPrimitive.Group
            data-slot="combobox-group"
            className={cn("flex flex-col", className)}
            {...props}
        />
    );
}

function ComboboxLabel({ className, ...props }: ComboboxPrimitive.GroupLabel.Props) {
    return (
        <ComboboxPrimitive.GroupLabel
            data-slot="combobox-label"
            className={cn(listLabelClassName, className)}
            {...props}
        />
    );
}

function ComboboxCollection({ ...props }: ComboboxPrimitive.Collection.Props) {
    return <ComboboxPrimitive.Collection data-slot="combobox-collection" {...props} />;
}

function ComboboxEmpty({ className, ...props }: ComboboxPrimitive.Empty.Props) {
    return (
        <ComboboxPrimitive.Empty
            data-slot="combobox-empty"
            className={cn(
                "hidden w-full justify-center py-3 text-center text-sm text-muted-foreground group-data-empty/combobox-content:flex",
                className,
            )}
            {...props}
        />
    );
}

function ComboboxSeparator({ className, ...props }: ComboboxPrimitive.Separator.Props) {
    return (
        <ComboboxPrimitive.Separator
            data-slot="combobox-separator"
            className={cn("-mx-1 my-1 h-px shrink-0 bg-border", className)}
            {...props}
        />
    );
}

function ComboboxChips({
    className,
    ...props
}: ComponentPropsWithRef<typeof ComboboxPrimitive.Chips> & ComboboxPrimitive.Chips.Props) {
    return (
        <ComboboxPrimitive.Chips
            data-slot="combobox-chips"
            className={cn(
                "flex min-h-9 w-full flex-wrap items-center gap-1.5 rounded-lg bg-card px-2 py-1.5 text-sm shadow-xs ring-1 ring-input transition-shadow duration-feedback ease-feedback ring-inset focus-within:ring-2 focus-within:ring-ring has-aria-invalid:ring-destructive/40",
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
}: ComboboxPrimitive.Chip.Props & { showRemove?: boolean }) {
    return (
        <ComboboxPrimitive.Chip
            data-slot="combobox-chip"
            className={cn(
                "flex h-6 w-fit items-center gap-1 rounded-md bg-card ps-1.5 pe-1.5 text-xs font-medium whitespace-nowrap text-foreground/80 ring-1 ring-input ring-inset has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50 has-data-[slot=combobox-chip-remove]:pe-0.5 data-highlighted:bg-accent",
                className,
            )}
            {...props}
        >
            {children}
            {showRemove && (
                <ComboboxPrimitive.ChipRemove
                    data-slot="combobox-chip-remove"
                    aria-label="Remove"
                    className="flex size-4 cursor-pointer items-center justify-center rounded-sm text-foreground/40 transition-colors duration-feedback ease-feedback hover:text-foreground/55"
                >
                    <XClose className="size-3 stroke-[2.5px]" />
                </ComboboxPrimitive.ChipRemove>
            )}
        </ComboboxPrimitive.Chip>
    );
}

function ComboboxChipsInput({ className, ...props }: ComboboxPrimitive.Input.Props) {
    return (
        <ComboboxPrimitive.Input
            data-slot="combobox-chip-input"
            className={cn(
                "min-w-16 flex-1 bg-transparent px-1 outline-none placeholder:text-muted-foreground",
                className,
            )}
            {...props}
        />
    );
}

function useComboboxAnchor() {
    return useRef<HTMLDivElement | null>(null);
}

export {
    Combobox,
    ComboboxInput,
    ComboboxContent,
    ComboboxList,
    ComboboxItem,
    ComboboxGroup,
    ComboboxLabel,
    ComboboxCollection,
    ComboboxEmpty,
    ComboboxSeparator,
    ComboboxChips,
    ComboboxChip,
    ComboboxChipsInput,
    ComboboxTrigger,
    ComboboxValue,
    useComboboxAnchor,
    comboboxInputVariants,
};
