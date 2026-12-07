import {
    type ResizableDirection,
    resizableGripClassName,
    resizableGroupClassName,
    resizableHandleClassName,
    resizablePanelClassName,
} from "@registry/styles/resizable";
import {
    Resizable,
    ResizableHandle as ResizableHandlePrimitive,
    ResizablePanel as ResizablePanelPrimitive,
} from "@ui-sdk/react/resizable";
import { DotsGrid } from "@untitledui/icons";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Styled<Props> = Omit<Props, "className"> & { className?: string };

// shadcn names the group's layout `direction`; UI SDK calls it `orientation`.
function ResizablePanelGroup({
    className,
    direction = "horizontal",
    ...props
}: Styled<Omit<ComponentProps<typeof Resizable>, "orientation">> & {
    direction?: ResizableDirection;
}) {
    return (
        <Resizable
            orientation={direction}
            className={cn(resizableGroupClassName(direction), className)}
            {...props}
        />
    );
}

function ResizablePanel({
    className,
    ...props
}: Styled<ComponentProps<typeof ResizablePanelPrimitive>>) {
    return (
        <ResizablePanelPrimitive className={cn(resizablePanelClassName, className)} {...props} />
    );
}

function ResizableHandle({
    className,
    withHandle,
    ...props
}: Styled<ComponentProps<typeof ResizableHandlePrimitive>> & { withHandle?: boolean }) {
    return (
        <ResizableHandlePrimitive className={cn(resizableHandleClassName, className)} {...props}>
            {withHandle && (
                <div className={resizableGripClassName}>
                    <DotsGrid />
                </div>
            )}
        </ResizableHandlePrimitive>
    );
}

export { ResizableHandle, ResizablePanel, ResizablePanelGroup };
