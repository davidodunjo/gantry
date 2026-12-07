import * as BaseSelect from "@registry/bases/base/ui/select";
import * as UiSdkSelect from "@registry/bases/ui-sdk/ui/select";
import type { ComponentBase } from "@/configs/componentBases";
import { type SelectDemo, selectDemoPeople } from "@/hooks/useSelectDemo";

type SelectDemoPreviewProps = { demo: SelectDemo; base: ComponentBase };

function SelectDemoPreview({ demo, base }: SelectDemoPreviewProps) {
    const disabled = demo.state === "disabled";
    const items = selectDemoPeople.map((person) => (
        <BaseSelect.SelectItem key={person.value} value={person.value}>
            {person.label}
        </BaseSelect.SelectItem>
    ));

    // Base UI's value shows labels only when it is given the items.
    if (base === "base") {
        const { Select, SelectContent, SelectTrigger, SelectValue } = BaseSelect;

        return (
            <Select size={demo.size} items={selectDemoPeople} disabled={disabled}>
                <SelectTrigger className="w-80 max-w-full" aria-label="Team member">
                    <SelectValue placeholder="Select team member" />
                </SelectTrigger>
                <SelectContent>{items}</SelectContent>
            </Select>
        );
    }

    const { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } = UiSdkSelect;

    return (
        <Select size={demo.size} disabled={disabled}>
            <SelectTrigger className="w-80 max-w-full" aria-label="Team member">
                <SelectValue placeholder="Select team member" />
            </SelectTrigger>
            <SelectContent>
                {selectDemoPeople.map((person) => (
                    <SelectItem key={person.value} value={person.value}>
                        {person.label}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}

export default SelectDemoPreview;
