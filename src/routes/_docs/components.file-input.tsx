import { type FileInputSize, fileInputSizeNames } from "@registry/styles/file-input";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import FieldDemoControls from "@/components/field-demo/FieldDemoControls";
import FileInputDemoPreview from "@/components/file-input-demo/FileInputDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";
import { useFieldDemo } from "@/hooks/useFieldDemo";

export const Route = createFileRoute("/_docs/components/file-input")({
    validateSearch: validateBaseSearch,
    component: FileInputPage,
});

function FileInputPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const demo = useFieldDemo<FileInputSize>("default");
    const [files, setFiles] = useState<"one" | "many">("one");
    const [loading, setLoading] = useState<"off" | "on">("off");

    return (
        <ComponentPage
            name="File Input"
            description="A field that shows the chosen file names, with a button that opens the file picker."
        >
            <ComponentPlayground
                stageKey={`${base}-${demo.size}-${files}-${loading}`}
                controls={
                    <FieldDemoControls demo={demo} sizes={fileInputSizeNames}>
                        <PlaygroundControl
                            label="Files"
                            options={["one", "many"] as const}
                            value={files}
                            onChange={setFiles}
                        />
                        <PlaygroundControl
                            label="Loading"
                            options={["off", "on"] as const}
                            value={loading}
                            onChange={setLoading}
                        />
                    </FieldDemoControls>
                }
            >
                <FileInputDemoPreview
                    demo={demo}
                    base={base}
                    multiple={files === "many"}
                    loading={loading === "on"}
                />
            </ComponentPlayground>
        </ComponentPage>
    );
}
