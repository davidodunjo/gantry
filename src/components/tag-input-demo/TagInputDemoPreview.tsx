import * as BaseTagInput from "@registry/bases/base/ui/tag-input";
import * as UiSdkTagInput from "@registry/bases/ui-sdk/ui/tag-input";
import type { TagInputSize } from "@registry/styles/tag-input";
import type { ComponentBase } from "@/configs/componentBases";
import type { fieldDemoStates } from "@/configs/demoOptions";

type TagInputDemoPreviewProps = {
    base: ComponentBase;
    size: TagInputSize;
    state: (typeof fieldDemoStates)[number];
};

function TagInputDemoPreview({ base, size, state }: TagInputDemoPreviewProps) {
    const { TagInput } = base === "base" ? BaseTagInput : UiSdkTagInput;

    return (
        <TagInput
            aria-label="Labels"
            placeholder="Add a label"
            defaultValue={["Design", "Research"]}
            size={size}
            disabled={state === "disabled"}
            aria-invalid={state === "invalid"}
            className="w-80 max-w-full"
        />
    );
}

export default TagInputDemoPreview;
