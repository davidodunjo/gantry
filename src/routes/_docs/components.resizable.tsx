import { resizableDirectionNames } from "@registry/styles/resizable";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import ResizableDemoPreview, {
    resizableDemoHandles,
} from "@/components/resizable-demo/ResizableDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/resizable")({ component: ResizablePage });

function ResizablePage() {
    const base = useComponentBase();
    const playground = usePlayground({
        direction: { options: resizableDirectionNames, initial: "horizontal" },
        handle: { options: resizableDemoHandles, initial: "line" },
    });

    return (
        <ComponentPage
            name="Resizable"
            description="Panels that people resize by dragging the line between them or with the arrow keys."
            playground={playground}
        >
            <ResizableDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
