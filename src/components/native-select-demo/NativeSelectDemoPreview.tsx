import * as BaseNativeSelect from "@registry/bases/base/ui/native-select";
import * as UiSdkNativeSelect from "@registry/bases/ui-sdk/ui/native-select";
import type { SelectSize } from "@registry/styles/select";
import type { ComponentBase } from "@/configs/componentBases";
import type { disabledDemoStates } from "@/configs/demoOptions";
import { demoPeople } from "@/configs/demoPeople";

type NativeSelectDemoPreviewProps = {
    base: ComponentBase;
    size: SelectSize;
    state: (typeof disabledDemoStates)[number];
};

function NativeSelectDemoPreview({ base, size, state }: NativeSelectDemoPreviewProps) {
    const { NativeSelect, NativeSelectOption } =
        base === "base" ? BaseNativeSelect : UiSdkNativeSelect;

    return (
        <NativeSelect
            size={size}
            disabled={state === "disabled"}
            aria-label="Team member"
            className="w-80 max-w-full"
        >
            {demoPeople.map((person) => (
                <NativeSelectOption key={person.value} value={person.value}>
                    {person.label}
                </NativeSelectOption>
            ))}
        </NativeSelect>
    );
}

export default NativeSelectDemoPreview;
