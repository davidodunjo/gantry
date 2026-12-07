import { createFileRoute } from "@tanstack/react-router";
import ChartDemoPreview, { chartDemoSeries } from "@/components/chart-demo/ChartDemoPreview";
import ComponentPage from "@/components/ComponentPage";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/chart")({ component: ChartPage });

function ChartPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        series: { options: chartDemoSeries, initial: "two" },
    });

    return (
        <ComponentPage
            name="Chart"
            description="A recharts chart in Gneiss's frame, colours, legend and tooltip."
            playground={playground}
        >
            <ChartDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
