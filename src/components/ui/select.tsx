import { Select as SelectPrimitive } from "@base-ui/react/select";
import { Check, ChevronDown, ChevronUp } from "@untitledui/icons";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps } from "react";

const Select = SelectPrimitive.Root;

function SelectGroup({ className, ...props }: SelectPrimitive.Group.Props) {
    return (
        <SelectPrimitive.Group
            data-slot="select-group"
            className={cn("scroll-my-1", className)}
            {...props}
        />
    );
}

function SelectValue({ className, ...props }: SelectPrimitive.Value.Props) {
    return (
        <SelectPrimitive.Value
            data-slot="select-value"
            className={cn("flex-1 truncate text-left", className)}
            {...props}
        />
    );
}

const selectTriggerVariants = cva(
    "group/select-trigger flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-lg bg-card font-medium text-foreground shadow-xs ring-1 ring-input transition-shadow duration-100 ease-linear outline-none select-none ring-inset focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:bg-secondary disabled:text-muted-foreground aria-invalid:ring-destructive/40 aria-invalid:focus-visible:ring-destructive data-placeholder:font-normal data-placeholder:text-muted-foreground data-popup-open:ring-2 data-popup-open:ring-ring [&_svg]:pointer-events-none [&_svg]:shrink-0",
    {
        variants: {
            size: {
                default: "h-9 ps-3 pe-2.5 text-sm",
                md: "h-10 px-3 text-base",
                lg: "h-11 px-3.5 text-base",
            },
        },
        defaultVariants: {
            size: "default",
        },
    },
);

function SelectTrigger({
    className,
    size = "default",
    children,
    ...props
}: SelectPrimitive.Trigger.Props & VariantProps<typeof selectTriggerVariants>) {
    return (
        <SelectPrimitive.Trigger
            data-slot="select-trigger"
            data-size={size}
            className={cn(selectTriggerVariants({ size }), className)}
            {...props}
        >
            {children}
            <SelectPrimitive.Icon
                render={
                    <ChevronDown
                        className={cn(
                            "text-foreground/40 transition-transform duration-150 ease-out group-data-popup-open/select-trigger:rotate-180",
                            size === "lg" ? "size-5" : "size-4 stroke-[2.25px]",
                        )}
                    />
                }
            />
        </SelectPrimitive.Trigger>
    );
}

function SelectContent({
    className,
    children,
    side = "bottom",
    sideOffset = 4,
    align = "start",
    alignOffset = 0,
    alignItemWithTrigger = false,
    ...props
}: SelectPrimitive.Popup.Props &
    Pick<
        SelectPrimitive.Positioner.Props,
        "align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger"
    >) {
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
                    className={cn(
                        "data-[side=bottom]:slide-in-from-top-0.5 data-[side=top]:slide-in-from-bottom-0.5 relative max-h-[min(var(--available-height),--spacing(64))] w-(--anchor-width) origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover text-popover-foreground shadow-lg ring-1 ring-border outline-none data-open:animate-in data-open:duration-150 data-open:ease-out data-open:fade-in-0 data-closed:animate-out data-closed:duration-100 data-closed:ease-in data-closed:fade-out-0",
                        className,
                    )}
                    {...props}
                >
                    <SelectScrollUpButton />
                    <SelectPrimitive.List className="flex flex-col gap-0.5 px-1.5 py-[5px]">
                        {children}
                    </SelectPrimitive.List>
                    <SelectScrollDownButton />
                </SelectPrimitive.Popup>
            </SelectPrimitive.Positioner>
        </SelectPrimitive.Portal>
    );
}

function SelectLabel({ className, ...props }: SelectPrimitive.GroupLabel.Props) {
    return (
        <SelectPrimitive.GroupLabel
            data-slot="select-label"
            className={cn("px-2 pt-1.5 pb-1 text-xs font-medium text-muted-foreground", className)}
            {...props}
        />
    );
}

function SelectItem({ className, children, ...props }: SelectPrimitive.Item.Props) {
    return (
        <SelectPrimitive.Item
            data-slot="select-item"
            className={cn(
                "relative flex w-full cursor-pointer items-center gap-2 rounded-md p-2 pe-2.5 text-sm font-medium text-foreground outline-none select-none data-highlighted:bg-accent data-selected:bg-accent data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-foreground/40",
                className,
            )}
            {...props}
        >
            <SelectPrimitive.ItemText className="flex min-w-0 flex-1 items-center gap-2 truncate [&_span]:font-normal [&_span]:text-muted-foreground">
                {children}
            </SelectPrimitive.ItemText>
            <SelectPrimitive.ItemIndicator
                render={<span data-slot="select-item-indicator" className="ms-auto flex" />}
            >
                <Check className="size-4 stroke-[2.25px] text-primary" />
            </SelectPrimitive.ItemIndicator>
        </SelectPrimitive.Item>
    );
}

function SelectSeparator({ className, ...props }: SelectPrimitive.Separator.Props) {
    return (
        <SelectPrimitive.Separator
            data-slot="select-separator"
            className={cn("pointer-events-none -mx-1.5 my-1 h-px bg-border", className)}
            {...props}
        />
    );
}

function SelectScrollUpButton({
    className,
    ...props
}: ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) {
    return (
        <SelectPrimitive.ScrollUpArrow
            data-slot="select-scroll-up-button"
            className={cn(
                "top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 text-foreground/40 [&_svg]:size-4",
                className,
            )}
            {...props}
        >
            <ChevronUp />
        </SelectPrimitive.ScrollUpArrow>
    );
}

function SelectScrollDownButton({
    className,
    ...props
}: ComponentProps<typeof SelectPrimitive.ScrollDownArrow>) {
    return (
        <SelectPrimitive.ScrollDownArrow
            data-slot="select-scroll-down-button"
            className={cn(
                "bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 text-foreground/40 [&_svg]:size-4",
                className,
            )}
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
    selectTriggerVariants,
};
