import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import FileUploadTriggerDemoPreview, {
    fileUploadTriggerAccepts,
} from "@/components/file-upload-trigger-demo/FileUploadTriggerDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/file-upload-trigger")({
    validateSearch: validateBaseSearch,
    component: FileUploadTriggerPage,
});

const acceptNames = Object.keys(
    fileUploadTriggerAccepts,
) as (keyof typeof fileUploadTriggerAccepts)[];
const selections = ["one file", "many files"] as const;

function FileUploadTriggerPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [accept, setAccept] = useState<keyof typeof fileUploadTriggerAccepts>("any");
    const [selection, setSelection] = useState<(typeof selections)[number]>("one file");

    return (
        <ComponentPage
            name="File Upload Trigger"
            description="Opens the browser's file dialog when its child is pressed."
        >
            <ComponentPlayground
                stageKey={`${base}-${accept}-${selection}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Accept"
                            options={acceptNames}
                            value={accept}
                            onChange={setAccept}
                        />
                        <PlaygroundControl
                            label="Selection"
                            options={selections}
                            value={selection}
                            onChange={setSelection}
                        />
                    </div>
                }
            >
                <FileUploadTriggerDemoPreview
                    base={base}
                    accept={accept}
                    multiple={selection === "many files"}
                />
            </ComponentPlayground>
        </ComponentPage>
    );
}
