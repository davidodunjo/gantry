import { TagInput as BaseTagInput } from "@registry/bases/base/ui/tag-input";
import { TagInput as UiSdkTagInput } from "@registry/bases/ui-sdk/ui/tag-input";
import type { TagInputSize } from "@registry/styles/tag-input";
import type { ComponentBase } from "@/configs/componentBases";
import type { FieldDemo } from "@/hooks/useFieldDemo";

type TagInputDemoPreviewProps = { demo: FieldDemo<TagInputSize>; base: ComponentBase };

function TagInputDemoPreview({ demo, base }: TagInputDemoPreviewProps) {
    const TagInput = base === "base" ? BaseTagInput : UiSdkTagInput;

    return (
        <TagInput
            aria-label="Labels"
            placeholder="Add a label"
            defaultValue={["Design", "Research"]}
            size={demo.size}
            disabled={demo.state === "disabled"}
            aria-invalid={demo.state === "invalid"}
            className="w-80 max-w-full"
        />
    );
}

export default TagInputDemoPreview;
