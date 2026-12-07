import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import {
    popoverContentClassName,
    popoverDescriptionClassName,
    popoverHeaderClassName,
    popoverTitleClassName,
} from "@registry/styles/popover";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// Gantry passes plain class strings, so state functions are left out.
type Styled<Props> = Omit<Props, "className"> & { className?: string };

function Popover(props: PopoverPrimitive.Root.Props) {
    return <PopoverPrimitive.Root data-slot="popover" {...props} />;
}

function PopoverTrigger(props: PopoverPrimitive.Trigger.Props) {
    return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />;
}

function PopoverContent({
    className,
    align = "center",
    alignOffset = 0,
    side = "bottom",
    sideOffset = 4,
    ...props
}: Styled<PopoverPrimitive.Popup.Props> &
    Pick<PopoverPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">) {
    return (
        <PopoverPrimitive.Portal>
            <PopoverPrimitive.Positioner
                align={align}
                alignOffset={alignOffset}
                side={side}
                sideOffset={sideOffset}
                className="isolate z-50"
            >
                <PopoverPrimitive.Popup
                    data-slot="popover-content"
                    className={cn(popoverContentClassName, className)}
                    {...props}
                />
            </PopoverPrimitive.Positioner>
        </PopoverPrimitive.Portal>
    );
}

function PopoverHeader({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="popover-header"
            className={cn(popoverHeaderClassName, className)}
            {...props}
        />
    );
}

function PopoverTitle({ className, ...props }: Styled<PopoverPrimitive.Title.Props>) {
    return (
        <PopoverPrimitive.Title
            data-slot="popover-title"
            className={cn(popoverTitleClassName, className)}
            {...props}
        />
    );
}

function PopoverDescription({ className, ...props }: Styled<PopoverPrimitive.Description.Props>) {
    return (
        <PopoverPrimitive.Description
            data-slot="popover-description"
            className={cn(popoverDescriptionClassName, className)}
            {...props}
        />
    );
}

export { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger };
