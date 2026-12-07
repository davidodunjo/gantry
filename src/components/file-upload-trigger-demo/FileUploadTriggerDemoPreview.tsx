import * as BaseButton from "@registry/bases/base/ui/button";
import * as BaseFileUploadTrigger from "@registry/bases/base/ui/file-upload-trigger";
import * as UiSdkButton from "@registry/bases/ui-sdk/ui/button";
import * as UiSdkFileUploadTrigger from "@registry/bases/ui-sdk/ui/file-upload-trigger";
import { Upload01 } from "@untitledui/icons";
import { useState } from "react";
import type { ComponentBase } from "@/configs/componentBases";

export const fileUploadTriggerDemoAccepts = ["any", "images", "pdf"] as const;
export const fileUploadTriggerDemoSelections = ["one file", "many files"] as const;

type FileUploadTriggerDemoAccept = (typeof fileUploadTriggerDemoAccepts)[number];

const fileUploadTriggerDemoAcceptTypes: Record<FileUploadTriggerDemoAccept, string | undefined> = {
    any: undefined,
    images: "image/*",
    pdf: ".pdf",
};

type FileUploadTriggerDemoPreviewProps = {
    base: ComponentBase;
    accept: FileUploadTriggerDemoAccept;
    selection: (typeof fileUploadTriggerDemoSelections)[number];
};

function FileUploadTriggerDemoPreview({
    base,
    accept,
    selection,
}: FileUploadTriggerDemoPreviewProps) {
    const isBase = base === "base";
    const { Button } = isBase ? BaseButton : UiSdkButton;
    const { FileUploadTrigger } = isBase ? BaseFileUploadTrigger : UiSdkFileUploadTrigger;
    const [fileNames, setFileNames] = useState<string[]>([]);

    return (
        <div className="flex flex-col items-center gap-3 p-6">
            <FileUploadTrigger
                accept={fileUploadTriggerDemoAcceptTypes[accept]}
                multiple={selection === "many files"}
                onSelect={(files) => setFileNames(Array.from(files ?? [], (file) => file.name))}
            >
                <Button variant="outline">
                    <Upload01 data-icon="inline-start" />
                    Upload
                </Button>
            </FileUploadTrigger>
            <p className="max-w-64 truncate text-sm text-muted-foreground" aria-live="polite">
                {fileNames.length === 0 ? "No file chosen" : fileNames.join(", ")}
            </p>
        </div>
    );
}

export default FileUploadTriggerDemoPreview;
