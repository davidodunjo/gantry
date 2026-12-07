import * as BaseTagSelect from "@registry/bases/base/ui/tag-select";
import * as UiSdkTagSelect from "@registry/bases/ui-sdk/ui/tag-select";
import type { SelectSize } from "@registry/styles/select";
import type { ComponentBase } from "@/configs/componentBases";
import type { fieldDemoStates, onOffDemoValues } from "@/configs/demoOptions";
import { demoPeople } from "@/configs/demoPeople";

type TagSelectDemoPreviewProps = {
    base: ComponentBase;
    size: SelectSize;
    state: (typeof fieldDemoStates)[number];
    avatars: (typeof onOffDemoValues)[number];
};

function TagSelectDemoPreview({ base, size, state, avatars }: TagSelectDemoPreviewProps) {
    const { TagSelect } = base === "base" ? BaseTagSelect : UiSdkTagSelect;

    return (
        <TagSelect
            aria-label="Team members"
            placeholder="Search"
            items={demoPeople}
            defaultValue={["phoenix", "olivia"]}
            size={size}
            avatars={avatars === "on"}
            disabled={state === "disabled"}
            aria-invalid={state === "invalid"}
            className="w-96 max-w-full"
        />
    );
}

export default TagSelectDemoPreview;
