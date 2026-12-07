import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import {
    type ButtonDemo,
    buttonDemoIcons,
    buttonDemoSizes,
    buttonDemoStates,
    buttonDemoVariants,
} from "@/hooks/useButtonDemo";
import { cn } from "@/lib/utils";

type ButtonDemoControlsProps = { demo: ButtonDemo; className?: string };

function ButtonDemoControls({ demo, className }: ButtonDemoControlsProps) {
    return (
        <div className={cn("flex flex-wrap gap-x-5 gap-y-4", className)}>
            <PlaygroundControl
                label="Variant"
                options={buttonDemoVariants}
                value={demo.variant}
                onChange={demo.setVariant}
            />
            <PlaygroundControl
                label="Size"
                options={buttonDemoSizes}
                value={demo.size}
                onChange={demo.setSize}
            />
            <PlaygroundControl
                label="Icon"
                options={buttonDemoIcons}
                value={demo.icon}
                onChange={demo.setIcon}
            />
            <PlaygroundControl
                label="State"
                options={buttonDemoStates}
                value={demo.state}
                onChange={demo.setState}
            />
        </div>
    );
}

export default ButtonDemoControls;
