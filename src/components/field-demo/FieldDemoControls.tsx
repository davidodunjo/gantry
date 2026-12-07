import type { ReactNode } from "react";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import { type FieldDemo, fieldDemoStates } from "@/hooks/useFieldDemo";

type FieldDemoControlsProps<Size extends string> = {
    demo: FieldDemo<Size>;
    sizes: readonly Size[];
    states?: readonly (typeof fieldDemoStates)[number][];
    // Extra controls for the page, after Size and State.
    children?: ReactNode;
};

function FieldDemoControls<Size extends string>({
    demo,
    sizes,
    states = fieldDemoStates,
    children,
}: FieldDemoControlsProps<Size>) {
    return (
        <div className="flex flex-wrap gap-x-5 gap-y-4">
            <PlaygroundControl
                label="Size"
                options={sizes}
                value={demo.size}
                onChange={demo.setSize}
            />
            <PlaygroundControl
                label="State"
                options={states}
                value={demo.state}
                onChange={demo.setState}
            />
            {children}
        </div>
    );
}

export default FieldDemoControls;
