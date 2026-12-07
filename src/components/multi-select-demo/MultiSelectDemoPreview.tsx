import * as BaseMultiSelect from "@registry/bases/base/ui/multi-select";
import * as UiSdkMultiSelect from "@registry/bases/ui-sdk/ui/multi-select";
import type { SelectSize } from "@registry/styles/select";
import type { ComponentBase } from "@/configs/componentBases";
import type { fieldDemoStates } from "@/configs/demoOptions";
import { demoPeople } from "@/configs/demoPeople";

type MultiSelectDemoPreviewProps = {
    base: ComponentBase;
    size: SelectSize;
    state: (typeof fieldDemoStates)[number];
};

function MultiSelectDemoPreview({ base, size, state }: MultiSelectDemoPreviewProps) {
    const { MultiSelect } = base === "base" ? BaseMultiSelect : UiSdkMultiSelect;

    return (
        <MultiSelect
            aria-label="Team members"
            items={demoPeople}
            placeholder="Select team members"
            supportingText={`of ${demoPeople.length}`}
            size={size}
            disabled={state === "disabled"}
            aria-invalid={state === "invalid"}
            className="w-80 max-w-full"
        />
    );
}

export default MultiSelectDemoPreview;
