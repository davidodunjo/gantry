import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import { type TooltipDemo, tooltipDemoSides } from "@/hooks/useTooltipDemo";

type TooltipDemoControlsProps = { demo: TooltipDemo };

function TooltipDemoControls({ demo }: TooltipDemoControlsProps) {
    return (
        <div className="flex flex-wrap gap-x-5 gap-y-4">
            <PlaygroundControl
                label="Side"
                options={tooltipDemoSides}
                value={demo.side}
                onChange={demo.setSide}
            />
        </div>
    );
}

export default TooltipDemoControls;
