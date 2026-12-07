import { Button as BaseButton } from "@registry/bases/base/ui/button";
import { FileUploadTrigger as BaseFileUploadTrigger } from "@registry/bases/base/ui/file-upload-trigger";
import { Button as UiSdkButton } from "@registry/bases/ui-sdk/ui/button";
import { FileUploadTrigger as UiSdkFileUploadTrigger } from "@registry/bases/ui-sdk/ui/file-upload-trigger";
import { Upload01 } from "@untitledui/icons";
import { useState } from "react";
import type { ComponentBase } from "@/configs/componentBases";

export const fileUploadTriggerAccepts = {
    any: undefined,
    images: "image/*",
    pdf: ".pdf",
} as const;

type FileUploadTriggerDemoPreviewProps = {
    base: ComponentBase;
    accept: keyof typeof fileUploadTriggerAccepts;
    multiple: boolean;
};

function FileUploadTriggerDemoPreview({
    base,
    accept,
    multiple,
}: FileUploadTriggerDemoPreviewProps) {
    const isBase = base === "base";
    const Button = isBase ? BaseButton : UiSdkButton;
    const FileUploadTrigger = isBase ? BaseFileUploadTrigger : UiSdkFileUploadTrigger;
    const [names, setNames] = useState<string[]>([]);

    return (
        <div className="flex flex-col items-center gap-3 p-6">
            <FileUploadTrigger
                accept={fileUploadTriggerAccepts[accept]}
                multiple={multiple}
                onSelect={(files) => setNames(Array.from(files ?? [], (file) => file.name))}
            >
                <Button variant="outline">
                    <Upload01 data-icon="inline-start" />
                    Upload
                </Button>
            </FileUploadTrigger>
            <p className="max-w-64 truncate text-sm text-muted-foreground" aria-live="polite">
                {names.length === 0 ? "No file chosen" : names.join(", ")}
            </p>
        </div>
    );
}

export default FileUploadTriggerDemoPreview;
