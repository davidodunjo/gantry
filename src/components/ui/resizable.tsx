import { cn } from "cn";
import * as ResizablePrimitive from "react-resizable-panels";

function ResizablePanelGroup({
    className,
    orientation,
    style,
    ...props
}: ResizablePrimitive.GroupProps) {
    return (
        <ResizablePrimitive.Group
            data-slot="resizable-panel-group"
            aria-orientation={orientation ?? "horizontal"}
            orientation={orientation}
            className={cn("flex h-full w-full aria-[orientation=vertical]:flex-col", className)}
            // The library sets an inline 100% size, which would beat a size class.
            style={{ height: undefined, width: undefined, ...style }}
            {...props}
        />
    );
}

function ResizablePanel({ ...props }: ResizablePrimitive.PanelProps) {
    return <ResizablePrimitive.Panel data-slot="resizable-panel" {...props} />;
}

function ResizableHandle({
    withHandle,
    className,
    ...props
}: ResizablePrimitive.SeparatorProps & {
    withHandle?: boolean;
}) {
    return (
        <ResizablePrimitive.Separator
            data-slot="resizable-handle"
            className={cn(
                "group/resizable-handle relative flex w-px items-center justify-center bg-border transition-colors duration-feedback ease-feedback after:absolute after:inset-y-0 after:left-1/2 after:w-3 after:-translate-x-1/2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-[orientation=horizontal]:h-px aria-[orientation=horizontal]:w-full aria-[orientation=horizontal]:after:left-0 aria-[orientation=horizontal]:after:h-3 aria-[orientation=horizontal]:after:w-full aria-[orientation=horizontal]:after:translate-x-0 aria-[orientation=horizontal]:after:-translate-y-1/2 data-[separator=active]:bg-foreground/30 data-[separator=hover]:bg-foreground/20 [&[aria-orientation=horizontal]>div]:rotate-90",
                className,
            )}
            {...props}
        >
            {withHandle && (
                <div className="z-10 flex h-6 w-1.5 shrink-0 rounded-full bg-card shadow-xs ring-1 ring-input transition-[height,background-color] duration-feedback ease-feedback ring-inset group-data-[separator=active]/resizable-handle:h-8 group-data-[separator=active]/resizable-handle:bg-foreground/30 group-data-[separator=active]/resizable-handle:ring-transparent group-data-[separator=hover]/resizable-handle:h-8" />
            )}
        </ResizablePrimitive.Separator>
    );
}

export { ResizableHandle, ResizablePanel, ResizablePanelGroup };
