import * as BaseFileInput from "@registry/bases/base/ui/file-input";
import * as UiSdkFileInput from "@registry/bases/ui-sdk/ui/file-input";
import type { FileInputSize } from "@registry/styles/file-input";
import type { ComponentBase } from "@/configs/componentBases";
import type { fieldDemoStates, onOffDemoValues } from "@/configs/demoOptions";

export const fileInputDemoFiles = ["one", "many"] as const;

type FileInputDemoPreviewProps = {
    base: ComponentBase;
    size: FileInputSize;
    state: (typeof fieldDemoStates)[number];
    files: (typeof fileInputDemoFiles)[number];
    loading: (typeof onOffDemoValues)[number];
};

function FileInputDemoPreview({ base, size, state, files, loading }: FileInputDemoPreviewProps) {
    const { FileInput } = base === "base" ? BaseFileInput : UiSdkFileInput;
    const multiple = files === "many";

    return (
        <FileInput
            aria-label="Attachment"
            size={size}
            multiple={multiple}
            loading={loading === "on"}
            placeholder={multiple ? "Choose files" : "Choose a file"}
            disabled={state === "disabled"}
            aria-invalid={state === "invalid"}
            className="w-96 max-w-full"
        />
    );
}

export default FileInputDemoPreview;
