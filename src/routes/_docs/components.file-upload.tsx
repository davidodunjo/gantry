import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import FileUploadDemoPreview from "@/components/file-upload-demo/FileUploadDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/file-upload")({
    validateSearch: validateBaseSearch,
    component: FileUploadPage,
});

function FileUploadPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [variant, setVariant] = useState<"bar" | "fill">("bar");
    const [state, setState] = useState<"idle" | "disabled">("idle");

    return (
        <ComponentPage
            name="File Upload"
            description="A drop zone that takes files by drag or click, and a list that shows each one's progress."
        >
            <ComponentPlayground
                stageKey={`${base}-${variant}-${state}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Item"
                            options={["bar", "fill"] as const}
                            value={variant}
                            onChange={setVariant}
                        />
                        <PlaygroundControl
                            label="State"
                            options={["idle", "disabled"] as const}
                            value={state}
                            onChange={setState}
                        />
                    </div>
                }
            >
                <FileUploadDemoPreview
                    base={base}
                    variant={variant}
                    disabled={state === "disabled"}
                />
            </ComponentPlayground>
        </ComponentPage>
    );
}
