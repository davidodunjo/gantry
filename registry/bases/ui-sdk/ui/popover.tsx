import {
    popoverContentClassName,
    popoverDescriptionClassName,
    popoverHeaderClassName,
    popoverTitleClassName,
} from "@registry/styles/popover";
import {
    PopoverContent as PopoverContentPrimitive,
    PopoverDescription as PopoverDescriptionPrimitive,
    Popover as PopoverPrimitive,
    PopoverTitle as PopoverTitlePrimitive,
    PopoverTrigger as PopoverTriggerPrimitive,
} from "@ui-sdk/react/popover";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// Gantry passes plain class strings, so state functions are left out.
type Styled<Props> = Omit<Props, "className"> & { className?: string };

function Popover(props: ComponentProps<typeof PopoverPrimitive>) {
    return <PopoverPrimitive {...props} />;
}

function PopoverTrigger(props: ComponentProps<typeof PopoverTriggerPrimitive>) {
    return <PopoverTriggerPrimitive {...props} />;
}

function PopoverContent({
    className,
    side = "bottom",
    align = "center",
    sideOffset = 4,
    ...props
}: Styled<ComponentProps<typeof PopoverContentPrimitive>>) {
    return (
        <PopoverContentPrimitive
            side={side}
            align={align}
            sideOffset={sideOffset}
            className={cn(popoverContentClassName, className)}
            {...props}
        />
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

function PopoverTitle({
    className,
    ...props
}: Styled<ComponentProps<typeof PopoverTitlePrimitive>>) {
    return <PopoverTitlePrimitive className={cn(popoverTitleClassName, className)} {...props} />;
}

function PopoverDescription({
    className,
    ...props
}: Styled<ComponentProps<typeof PopoverDescriptionPrimitive>>) {
    return (
        <PopoverDescriptionPrimitive
            className={cn(popoverDescriptionClassName, className)}
            {...props}
        />
    );
}

export { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger };
