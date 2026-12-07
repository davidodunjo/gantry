import { FileInput as BaseFileInput } from "@registry/bases/base/ui/file-input";
import { FileInput as UiSdkFileInput } from "@registry/bases/ui-sdk/ui/file-input";
import type { FileInputSize } from "@registry/styles/file-input";
import type { ComponentBase } from "@/configs/componentBases";
import type { FieldDemo } from "@/hooks/useFieldDemo";

type FileInputDemoPreviewProps = {
    demo: FieldDemo<FileInputSize>;
    base: ComponentBase;
    multiple: boolean;
    loading: boolean;
};

function FileInputDemoPreview({ demo, base, multiple, loading }: FileInputDemoPreviewProps) {
    const FileInput = base === "base" ? BaseFileInput : UiSdkFileInput;

    return (
        <FileInput
            aria-label="Attachment"
            size={demo.size}
            multiple={multiple}
            loading={loading}
            placeholder={multiple ? "Choose files" : "Choose a file"}
            disabled={demo.state === "disabled"}
            aria-invalid={demo.state === "invalid"}
            className="w-96 max-w-full"
        />
    );
}

export default FileInputDemoPreview;
