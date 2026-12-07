import * as BaseNativeSelect from "@registry/bases/base/ui/native-select";
import * as UiSdkNativeSelect from "@registry/bases/ui-sdk/ui/native-select";
import type { ComponentBase } from "@/configs/componentBases";
import { type SelectDemo, selectDemoPeople } from "@/hooks/useSelectDemo";

type NativeSelectDemoPreviewProps = { demo: SelectDemo; base: ComponentBase };

function NativeSelectDemoPreview({ demo, base }: NativeSelectDemoPreviewProps) {
    const { NativeSelect, NativeSelectOption } =
        base === "base" ? BaseNativeSelect : UiSdkNativeSelect;

    return (
        <NativeSelect
            size={demo.size}
            disabled={demo.state === "disabled"}
            aria-label="Team member"
            className="w-80 max-w-full"
        >
            {selectDemoPeople.map((person) => (
                <NativeSelectOption key={person.value} value={person.value}>
                    {person.label}
                </NativeSelectOption>
            ))}
        </NativeSelect>
    );
}

export default NativeSelectDemoPreview;
