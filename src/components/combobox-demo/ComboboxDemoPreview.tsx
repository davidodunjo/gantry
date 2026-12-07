import * as BaseCombobox from "@registry/bases/base/ui/combobox";
import * as UiSdkCombobox from "@registry/bases/ui-sdk/ui/combobox";
import type { SelectSize } from "@registry/styles/select";
import type { ComponentBase } from "@/configs/componentBases";
import type { disabledDemoStates } from "@/configs/demoOptions";
import { demoPeople } from "@/configs/demoPeople";

const names = demoPeople.map((person) => person.label);

type ComboboxDemoPreviewProps = {
    base: ComponentBase;
    size: SelectSize;
    state: (typeof disabledDemoStates)[number];
};

function ComboboxDemoPreview({ base, size, state }: ComboboxDemoPreviewProps) {
    const isDisabled = state === "disabled";

    if (base === "base") {
        const {
            Combobox,
            ComboboxContent,
            ComboboxEmpty,
            ComboboxInput,
            ComboboxItem,
            ComboboxList,
        } = BaseCombobox;

        return (
            <Combobox size={size} items={names} disabled={isDisabled}>
                <ComboboxInput
                    placeholder="Search"
                    aria-label="Team member"
                    className="w-80 max-w-full"
                />
                <ComboboxContent>
                    <ComboboxEmpty>No people found.</ComboboxEmpty>
                    <ComboboxList>
                        {(name: string) => (
                            <ComboboxItem key={name} value={name}>
                                {name}
                            </ComboboxItem>
                        )}
                    </ComboboxList>
                </ComboboxContent>
            </Combobox>
        );
    }

    const { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } =
        UiSdkCombobox;

    return (
        <Combobox size={size} disabled={isDisabled}>
            <ComboboxInput
                placeholder="Search"
                aria-label="Team member"
                className="w-80 max-w-full"
            />
            <ComboboxContent>
                <ComboboxEmpty>No people found.</ComboboxEmpty>
                <ComboboxList>
                    {names.map((name) => (
                        <ComboboxItem key={name} value={name}>
                            {name}
                        </ComboboxItem>
                    ))}
                </ComboboxList>
            </ComboboxContent>
        </Combobox>
    );
}

export default ComboboxDemoPreview;
