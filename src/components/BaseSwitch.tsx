import { useNavigate, useSearch } from "@tanstack/react-router";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import { type ComponentBase, componentBases } from "@/configs/componentBases";

const baseLabels: Record<ComponentBase, string> = { "ui-sdk": "UI SDK", base: "Base UI" };

function BaseSwitch() {
    const { base } = useSearch({ strict: false });
    const navigate = useNavigate();
    const activeBase: ComponentBase = base === "base" ? "base" : "ui-sdk";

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
            value={activeBase}
            onChange={handleBaseChange}
            optionLabels={baseLabels}
        />
    );
}

export default BaseSwitch;
