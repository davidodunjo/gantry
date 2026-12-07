import * as BaseResizable from "@registry/bases/base/ui/resizable";
import * as UiSdkResizable from "@registry/bases/ui-sdk/ui/resizable";
import type { ResizableDirection } from "@registry/styles/resizable";
import type { ComponentBase } from "@/configs/componentBases";

export const resizableDemoHandles = ["line", "grip"] as const;

type ResizableDemoPreviewProps = {
    base: ComponentBase;
    direction: ResizableDirection;
    handle: (typeof resizableDemoHandles)[number];
};

function Pane({ title, text }: { title: string; text: string }) {
    return (
        <div className="flex size-full flex-col gap-0.5 p-3">
            <h3 className="text-sm font-medium text-foreground">{title}</h3>
            <p className="text-sm text-muted-foreground">{text}</p>
        </div>
    );
}

function ResizableDemoPreview({ base, direction, handle }: ResizableDemoPreviewProps) {
    const { ResizableHandle, ResizablePanel, ResizablePanelGroup } =
        base === "base" ? BaseResizable : UiSdkResizable;
    const withHandle = handle === "grip";

    return (
        <div className="h-72 w-full max-w-xl overflow-hidden rounded-lg bg-card shadow-xs ring-1 ring-border">
            <ResizablePanelGroup direction={direction}>
                <ResizablePanel defaultSize={35} minSize={20}>
                    <Pane title="Files" text="Drag the line, or focus it and use the arrow keys." />
                </ResizablePanel>
                <ResizableHandle aria-label="Resize files" withHandle={withHandle} />
                <ResizablePanel defaultSize={65} minSize={30}>
                    <Pane title="Editor" text="Takes the space that is left." />
                </ResizablePanel>
            </ResizablePanelGroup>
        </div>
    );
}

export default ResizableDemoPreview;
