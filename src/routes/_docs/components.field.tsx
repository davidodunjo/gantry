import { inputSizeNames } from "@registry/styles/input";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import FieldDemoPreview from "@/components/field-demo/FieldDemoPreview";
import { fieldDemoStates } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/field")({ component: FieldPage });

function FieldPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: inputSizeNames, initial: "default" },
        state: { options: fieldDemoStates, initial: "idle", restage: false },
    });

    return (
        <ComponentPage
            name="Field"
            description="Connects a control to its label, description and error, and lays form fields out."
            playground={playground}
        >
            <FieldDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
