import * as BaseSelect from "@registry/bases/base/ui/select";
import * as UiSdkSelect from "@registry/bases/ui-sdk/ui/select";
import type { SelectSize } from "@registry/styles/select";
import type { ComponentBase } from "@/configs/componentBases";
import type { disabledDemoStates } from "@/configs/demoOptions";
import { demoPeople } from "@/configs/demoPeople";

type SelectDemoPreviewProps = {
    base: ComponentBase;
    size: SelectSize;
    state: (typeof disabledDemoStates)[number];
};

function SelectDemoPreview({ base, size, state }: SelectDemoPreviewProps) {
    const disabled = state === "disabled";

    if (base === "base") {
        const { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } = BaseSelect;

        return (
            <Select size={size} items={demoPeople} disabled={disabled}>
                <SelectTrigger className="w-80 max-w-full" aria-label="Team member">
                    <SelectValue placeholder="Select team member" />
                </SelectTrigger>
                <SelectContent>
                    {demoPeople.map((person) => (
                        <SelectItem key={person.value} value={person.value}>
                            {person.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        );
    }

    const { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } = UiSdkSelect;

    return (
        <Select size={size} disabled={disabled}>
            <SelectTrigger className="w-80 max-w-full" aria-label="Team member">
                <SelectValue placeholder="Select team member" />
            </SelectTrigger>
            <SelectContent>
                {demoPeople.map((person) => (
                    <SelectItem key={person.value} value={person.value}>
                        {person.label}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}

export default SelectDemoPreview;
