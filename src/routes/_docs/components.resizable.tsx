import { type ResizableDirection, resizableDirectionNames } from "@registry/styles/resizable";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import ResizableDemoPreview, {
    resizableDemoHandles,
} from "@/components/resizable-demo/ResizableDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/resizable")({
    validateSearch: validateBaseSearch,
    component: ResizablePage,
});

function ResizablePage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [direction, setDirection] = useState<ResizableDirection>("horizontal");
    const [handle, setHandle] = useState<(typeof resizableDemoHandles)[number]>("line");

    return (
        <ComponentPage
            name="Resizable"
            description="Panels that people resize by dragging the line between them or with the arrow keys."
        >
            <ComponentPlayground
                stageKey={`${base}-${direction}-${handle}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Direction"
                            options={resizableDirectionNames}
                            value={direction}
                            onChange={setDirection}
                        />
                        <PlaygroundControl
                            label="Handle"
                            options={resizableDemoHandles}
                            value={handle}
                            onChange={setHandle}
                        />
                    </div>
                }
            >
                <ResizableDemoPreview base={base} direction={direction} handle={handle} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
