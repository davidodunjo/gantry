import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import LabelDemoPreview, { labelDemoRequirements } from "@/components/label-demo/LabelDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/label")({ component: LabelPage });

function LabelPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        required: { options: labelDemoRequirements, initial: "optional", restage: false },
    });

    return (
        <ComponentPage
            name="Label"
            description="Names a form control, and passes a press on it to the control."
            playground={playground}
        >
            <LabelDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
