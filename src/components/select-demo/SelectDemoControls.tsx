import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import { type SelectDemo, selectDemoSizes, selectDemoStates } from "@/hooks/useSelectDemo";

type SelectDemoControlsProps = { demo: SelectDemo };

function SelectDemoControls({ demo }: SelectDemoControlsProps) {
    return (
        <div className="flex flex-wrap gap-x-5 gap-y-4">
            <PlaygroundControl
                label="Size"
                options={selectDemoSizes}
                value={demo.size}
                onChange={demo.setSize}
            />
            <PlaygroundControl
                label="State"
                options={selectDemoStates}
                value={demo.state}
                onChange={demo.setState}
            />
        </div>
    );
}

export default SelectDemoControls;
