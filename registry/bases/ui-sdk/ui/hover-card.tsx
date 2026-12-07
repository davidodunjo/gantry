import { hoverCardContentClassName } from "@registry/styles/hover-card";
import {
    HoverCardContent as HoverCardContentPrimitive,
    HoverCard as HoverCardPrimitive,
    HoverCardTrigger as HoverCardTriggerPrimitive,
} from "@ui-sdk/react/hover-card";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// Gantry passes plain class strings, so state functions are left out.
type Styled<Props> = Omit<Props, "className"> & { className?: string };

function HoverCard(props: ComponentProps<typeof HoverCardPrimitive>) {
    return <HoverCardPrimitive {...props} />;
}

function HoverCardTrigger(props: ComponentProps<typeof HoverCardTriggerPrimitive>) {
    return <HoverCardTriggerPrimitive {...props} />;
}

function HoverCardContent({
    className,
    side = "bottom",
    align = "center",
    sideOffset = 4,
    ...props
}: Styled<ComponentProps<typeof HoverCardContentPrimitive>>) {
    return (
        <HoverCardContentPrimitive
            side={side}
            align={align}
            sideOffset={sideOffset}
            className={cn(hoverCardContentClassName, className)}
            {...props}
        />
    );
}

export { HoverCard, HoverCardContent, HoverCardTrigger };
