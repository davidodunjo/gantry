import { useNavigate } from "@tanstack/react-router";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import { type ComponentBase, componentBases } from "@/configs/componentBases";
import { useComponentBase } from "@/hooks/useComponentBase";

const baseLabels: Record<ComponentBase, string> = { "ui-sdk": "UI SDK", base: "Base UI" };

function BaseSwitch() {
    const base = useComponentBase();
    const navigate = useNavigate();

    function handleBaseChange(nextBase: ComponentBase) {
        void navigate({
            to: ".",
            search: (previous) => ({ ...previous, base: nextBase === "base" ? "base" : undefined }),
            replace: true,
            resetScroll: false,
        });
    }

    return (
        <PlaygroundControl
            label="Base"
            options={componentBases}
            value={base}
            onChange={handleBaseChange}
            optionLabels={baseLabels}
        />
    );
}

export default BaseSwitch;
