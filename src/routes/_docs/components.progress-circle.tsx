import {
    progressCircleShapeNames,
    progressCircleSizeNames,
} from "@registry/styles/progress-circle";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import ProgressCircleDemoPreview, {
    progressCircleDemoLabels,
    progressCircleDemoValues,
} from "@/components/progress-circle-demo/ProgressCircleDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/progress-circle")({
    component: ProgressCirclePage,
});

function ProgressCirclePage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: progressCircleSizeNames, initial: "default" },
        shape: { options: progressCircleShapeNames, initial: "circle" },
        value: { options: progressCircleDemoValues, initial: "60", restage: false },
        label: { options: progressCircleDemoLabels, initial: "label" },
    });

    return (
        <ComponentPage
            name="Progress Circle"
            description="Shows progress as a ring or half ring, with the percentage in the middle."
            playground={playground}
        >
            <ProgressCircleDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
