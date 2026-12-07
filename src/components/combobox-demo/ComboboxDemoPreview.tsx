import * as BaseCombobox from "@registry/bases/base/ui/combobox";
import * as UiSdkCombobox from "@registry/bases/ui-sdk/ui/combobox";
import type { ComponentBase } from "@/configs/componentBases";
import { type SelectDemo, selectDemoPeople } from "@/hooks/useSelectDemo";

const names = selectDemoPeople.map((person) => person.label);

type ComboboxDemoPreviewProps = { demo: SelectDemo; base: ComponentBase };

function ComboboxDemoPreview({ demo, base }: ComboboxDemoPreviewProps) {
    const disabled = demo.state === "disabled";

    // Base UI filters the items it is given and renders the list from a function.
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
            <Combobox size={demo.size} items={names} disabled={disabled}>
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
        <Combobox size={demo.size} disabled={disabled}>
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
