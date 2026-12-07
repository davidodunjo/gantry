import { checkboxSizeNames } from "@registry/styles/checkbox";
import { createFileRoute } from "@tanstack/react-router";
import CheckboxDemoPreview, {
    checkboxDemoValues,
} from "@/components/checkbox-demo/CheckboxDemoPreview";
import ComponentPage from "@/components/ComponentPage";
import { fieldDemoStates } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/checkbox")({ component: CheckboxPage });

function CheckboxPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: checkboxSizeNames, initial: "default" },
        state: { options: fieldDemoStates, initial: "idle", restage: false },
        value: { options: checkboxDemoValues, initial: "unchecked" },
    });

    return (
        <ComponentPage
            name="Checkbox"
            description="Turns one option on or off, or shows a mixed state for a group."
            playground={playground}
        >
            <CheckboxDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
