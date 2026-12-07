import { tooltipContentClassName, tooltipDelay, tooltipSideOffset } from "@registry/styles/tooltip";
import {
    TooltipContent as TooltipContentPrimitive,
    Tooltip as TooltipPrimitive,
    TooltipTrigger as TooltipTriggerPrimitive,
} from "@ui-sdk/react/tooltip";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Styled<Props> = Omit<Props, "className"> & { className?: string };

function TooltipProvider({ children }: { children?: ReactNode; delay?: number }) {
    return children;
}

function Tooltip({ delay = tooltipDelay, ...props }: ComponentProps<typeof TooltipPrimitive>) {
    return <TooltipPrimitive delay={delay} {...props} />;
}

function TooltipTrigger(props: ComponentProps<typeof TooltipTriggerPrimitive>) {
    return <TooltipTriggerPrimitive {...props} />;
}

function TooltipContent({
    className,
    align = "center",
    side = "top",
    sideOffset = tooltipSideOffset,
    ...props
}: Styled<ComponentProps<typeof TooltipContentPrimitive>>) {
    return (
        <TooltipContentPrimitive
            align={align}
            side={side}
            sideOffset={sideOffset}
            className={cn(tooltipContentClassName, className)}
            {...props}
        />
    );
}

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger };
