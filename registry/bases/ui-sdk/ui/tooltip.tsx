import { tooltipContentClassName, tooltipDelay, tooltipSideOffset } from "@registry/styles/tooltip";
import {
    TooltipContent as TooltipContentPrimitive,
    Tooltip as TooltipPrimitive,
    TooltipTrigger as TooltipTriggerPrimitive,
} from "@ui-sdk/react/tooltip";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

// Gantry passes plain class strings, so state functions are left out.
type Styled<Props> = Omit<Props, "className"> & { className?: string };

// UI SDK tooltips already open at once while another was just open, so the provider only passes
// its children through. It stays so code written for shadcn keeps working.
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
    side = "top",
    sideOffset = tooltipSideOffset,
    align = "center",
    ...props
}: Styled<ComponentProps<typeof TooltipContentPrimitive>>) {
    return (
        <TooltipContentPrimitive
            side={side}
            sideOffset={sideOffset}
            align={align}
            className={cn(tooltipContentClassName, className)}
            {...props}
        />
    );
}

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger };
