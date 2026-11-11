import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComboboxExamples from "@/components/component-examples/ComboboxExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
} from "@/components/ui/combobox";

const sizeOptions = ["default", "md", "lg"] as const;
const clearOptions = ["no", "yes"] as const;

const members = [
    "Olivia Rhye",
    "Phoenix Baker",
    "Lana Steiner",
    "Demi Wilkinson",
    "Candice Wu",
    "Natali Craig",
    "Drew Cano",
    "Orlando Diggs",
];

export const Route = createFileRoute("/_docs/components/combobox")({
    component: ComboboxPage,
});

function ComboboxPage() {
    const [size, setSize] = useState<(typeof sizeOptions)[number]>("default");
    const [clear, setClear] = useState<(typeof clearOptions)[number]>("no");
    const sizeProp = size === "default" ? "" : ` size="${size}"`;
    const clearProp = clear === "yes" ? " showClear" : "";

    return (
        <ComponentPage
            examples={<ComboboxExamples />}
            name="Combobox"
            description="Searches a list and picks an option."
        >
            <ComponentPlayground
                code={`<Combobox items={members}><ComboboxInput${sizeProp}${clearProp} placeholder="Search team members" aria-label="Team member" className="w-80 max-w-full" /><ComboboxContent><ComboboxEmpty>No members found.</ComboboxEmpty><ComboboxList>{(member) => <ComboboxItem key={member} value={member}>{member}</ComboboxItem>}</ComboboxList></ComboboxContent></Combobox>`}
                controls={
                    <>
                        <PlaygroundControl
                            label="Size"
                            options={sizeOptions}
                            value={size}
                            onChange={setSize}
                        />
                        <PlaygroundControl
                            label="Clear"
                            options={clearOptions}
                            value={clear}
                            onChange={setClear}
                        />
                    </>
                }
            >
                <Combobox items={members}>
                    <ComboboxInput
                        size={size}
                        showClear={clear === "yes"}
                        placeholder="Search team members"
                        aria-label="Team member"
                        className="w-80 max-w-full"
                    />
                    <ComboboxContent>
                        <ComboboxEmpty>No members found.</ComboboxEmpty>
                        <ComboboxList>
                            {(member: string) => (
                                <ComboboxItem key={member} value={member}>
                                    {member}
                                </ComboboxItem>
                            )}
                        </ComboboxList>
                    </ComboboxContent>
                </Combobox>
            </ComponentPlayground>
        </ComponentPage>
    );
}
