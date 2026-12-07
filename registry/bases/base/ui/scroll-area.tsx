import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area";
import {
    scrollAreaClassName,
    scrollAreaViewportClassName,
    scrollbarClassNames,
    scrollbarTrackClassName,
    scrollThumbClassName,
} from "@registry/styles/scroll-area";
import { cn } from "@/lib/utils";

type Styled<Props> = Omit<Props, "className"> & { className?: string };

type ScrollAreaProps = Styled<ScrollAreaPrimitive.Root.Props> & {
    // Which bars to draw. Vertical by default.
    orientation?: "vertical" | "horizontal" | "both";
};

function ScrollArea({ className, children, orientation = "vertical", ...props }: ScrollAreaProps) {
    return (
        <ScrollAreaPrimitive.Root
            data-slot="scroll-area"
            className={cn(scrollAreaClassName, className)}
            {...props}
        >
            <ScrollAreaPrimitive.Viewport
                data-slot="scroll-area-viewport"
                className={scrollAreaViewportClassName}
            >
                {children}
            </ScrollAreaPrimitive.Viewport>
            {orientation !== "horizontal" && <ScrollBar orientation="vertical" />}
            {orientation !== "vertical" && <ScrollBar orientation="horizontal" />}
            <ScrollAreaPrimitive.Corner />
        </ScrollAreaPrimitive.Root>
    );
}

function ScrollBar({
    className,
    orientation = "vertical",
    ...props
}: Styled<ScrollAreaPrimitive.Scrollbar.Props>) {
    return (
        <ScrollAreaPrimitive.Scrollbar
            data-slot="scroll-area-scrollbar"
            orientation={orientation}
            className={cn(scrollbarClassNames[orientation], scrollbarTrackClassName, className)}
            {...props}
        >
            <ScrollAreaPrimitive.Thumb
                data-slot="scroll-area-thumb"
                className={scrollThumbClassName}
            />
        </ScrollAreaPrimitive.Scrollbar>
    );
}

export { ScrollArea, ScrollBar };
