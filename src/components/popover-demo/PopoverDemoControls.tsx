import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import { type PopoverDemo, popoverDemoAligns, popoverDemoSides } from "@/hooks/usePopoverDemo";

type PopoverDemoControlsProps = { demo: PopoverDemo };

function PopoverDemoControls({ demo }: PopoverDemoControlsProps) {
    return (
        <div className="flex flex-wrap gap-x-5 gap-y-4">
            <PlaygroundControl
                label="Side"
                options={popoverDemoSides}
                value={demo.side}
                onChange={demo.setSide}
            />
            <PlaygroundControl
                label="Align"
                options={popoverDemoAligns}
                value={demo.align}
                onChange={demo.setAlign}
            />
        </div>
    );
}

export default PopoverDemoControls;
