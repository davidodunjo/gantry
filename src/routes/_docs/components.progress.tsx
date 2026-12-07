import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import ProgressDemoPreview, {
    progressDemoParts,
    progressDemoValues,
} from "@/components/progress-demo/ProgressDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/progress")({ component: ProgressPage });

function ProgressPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        value: { options: progressDemoValues, initial: "40", restage: false },
        parts: { options: progressDemoParts, initial: "label and value" },
    });

    return (
        <ComponentPage
            name="Progress"
            description="Shows how far a task has come, or that it is still working."
            playground={playground}
        >
            <ProgressDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
