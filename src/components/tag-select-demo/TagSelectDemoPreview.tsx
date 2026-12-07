import { TagSelect as BaseTagSelect } from "@registry/bases/base/ui/tag-select";
import { TagSelect as UiSdkTagSelect } from "@registry/bases/ui-sdk/ui/tag-select";
import type { ComponentBase } from "@/configs/componentBases";
import type { FieldDemo } from "@/hooks/useFieldDemo";
import { selectDemoPeople } from "@/hooks/useSelectDemo";

type TagSelectDemoPreviewProps = {
    demo: FieldDemo<"default" | "md" | "lg">;
    base: ComponentBase;
    avatars: boolean;
};

function TagSelectDemoPreview({ demo, base, avatars }: TagSelectDemoPreviewProps) {
    const TagSelect = base === "base" ? BaseTagSelect : UiSdkTagSelect;

    return (
        <TagSelect
            aria-label="Team members"
            placeholder="Search"
            items={selectDemoPeople}
            defaultValue={["phoenix", "olivia"]}
            size={demo.size}
            avatars={avatars}
            disabled={demo.state === "disabled"}
            aria-invalid={demo.state === "invalid"}
            className="w-96 max-w-full"
        />
    );
}

export default TagSelectDemoPreview;
