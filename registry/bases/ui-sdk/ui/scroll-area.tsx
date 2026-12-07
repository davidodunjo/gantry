import {
    scrollAreaClassName,
    scrollAreaViewportClassName,
    scrollbarClassNames,
    scrollbarTrackClassName,
    scrollThumbClassName,
} from "@registry/styles/scroll-area";
import {
    ScrollArea as ScrollAreaPrimitive,
    ScrollAreaContent,
    ScrollAreaCorner,
    ScrollAreaScrollbar,
    ScrollAreaThumb,
    ScrollAreaViewport,
} from "@ui-sdk/react/scroll-area";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Styled<Props> = Omit<Props, "className"> & { className?: string };

type ScrollAreaProps = Styled<ComponentProps<typeof ScrollAreaPrimitive>> & {
    // Which bars to draw. Vertical by default.
    orientation?: "vertical" | "horizontal" | "both";
};

function ScrollArea({ className, children, orientation = "vertical", ...props }: ScrollAreaProps) {
    return (
        <ScrollAreaPrimitive className={cn(scrollAreaClassName, className)} {...props}>
            <ScrollAreaViewport className={scrollAreaViewportClassName}>
                <ScrollAreaContent>{children}</ScrollAreaContent>
            </ScrollAreaViewport>
            {orientation !== "horizontal" && <ScrollBar orientation="vertical" />}
            {orientation !== "vertical" && <ScrollBar orientation="horizontal" />}
            {orientation === "both" && <ScrollAreaCorner />}
        </ScrollAreaPrimitive>
    );
}

function ScrollBar({
    className,
    orientation = "vertical",
    ...props
}: Styled<ComponentProps<typeof ScrollAreaScrollbar>>) {
    return (
        <ScrollAreaScrollbar
            orientation={orientation}
            className={cn(scrollbarClassNames[orientation], scrollbarTrackClassName, className)}
            {...props}
        >
            <ScrollAreaThumb className={scrollThumbClassName} />
        </ScrollAreaScrollbar>
    );
}

export { ScrollArea, ScrollBar };
