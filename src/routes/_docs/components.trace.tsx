import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import TraceDemoPreview, { traceDemoRuns } from "@/components/trace-demo/TraceDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/trace")({ component: TracePage });

function TracePage() {
    const base = useComponentBase();
    const playground = usePlayground({
        run: { options: traceDemoRuns, initial: "finished" },
    });

    return (
        <ComponentPage
            name="Trace"
            description="The steps an agent took, each with a status, a duration and openable detail."
            playground={playground}
        >
            <TraceDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
