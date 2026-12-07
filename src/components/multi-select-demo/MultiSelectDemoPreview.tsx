import { MultiSelect as BaseMultiSelect } from "@registry/bases/base/ui/multi-select";
import { MultiSelect as UiSdkMultiSelect } from "@registry/bases/ui-sdk/ui/multi-select";
import type { SelectSize } from "@registry/styles/select";
import type { ComponentBase } from "@/configs/componentBases";
import type { FieldDemo } from "@/hooks/useFieldDemo";
import { selectDemoPeople } from "@/hooks/useSelectDemo";

type MultiSelectDemoPreviewProps = { demo: FieldDemo<SelectSize>; base: ComponentBase };

function MultiSelectDemoPreview({ demo, base }: MultiSelectDemoPreviewProps) {
    const MultiSelect = base === "base" ? BaseMultiSelect : UiSdkMultiSelect;

    return (
        <MultiSelect
            aria-label="Team members"
            items={selectDemoPeople}
            placeholder="Select team members"
            supportingText={`of ${selectDemoPeople.length}`}
            size={demo.size}
            disabled={demo.state === "disabled"}
            aria-invalid={demo.state === "invalid"}
            className="w-80 max-w-full"
        />
    );
}

export default MultiSelectDemoPreview;
