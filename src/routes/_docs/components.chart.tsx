import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ChartDemoPreview, { chartDemoSeries } from "@/components/chart-demo/ChartDemoPreview";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/chart")({
    validateSearch: validateBaseSearch,
    component: ChartPage,
});

function ChartPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [series, setSeries] = useState<(typeof chartDemoSeries)[number]>("two");

    return (
        <ComponentPage
            name="Chart"
            description="A recharts chart in Gneiss's frame, colours, legend and tooltip."
        >
            <ComponentPlayground
                stageKey={`${base}-${series}`}
                controls={
                    <PlaygroundControl
                        label="Series"
                        options={chartDemoSeries}
                        value={series}
                        onChange={setSeries}
                    />
                }
            >
                <ChartDemoPreview base={base} series={series} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
