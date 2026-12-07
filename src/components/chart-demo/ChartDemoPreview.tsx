import * as BaseChart from "@registry/bases/base/ui/chart";
import * as UiSdkChart from "@registry/bases/ui-sdk/ui/chart";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import type { ComponentBase } from "@/configs/componentBases";

export const chartDemoSeries = ["one", "two"] as const;

const data = [
    { month: "Jan", desktop: 186, mobile: 80 },
    { month: "Feb", desktop: 305, mobile: 200 },
    { month: "Mar", desktop: 237, mobile: 120 },
    { month: "Apr", desktop: 73, mobile: 190 },
    { month: "May", desktop: 209, mobile: 130 },
    { month: "Jun", desktop: 214, mobile: 140 },
];

const config = {
    desktop: { label: "Desktop" },
    mobile: { label: "Mobile" },
};

type ChartDemoPreviewProps = {
    base: ComponentBase;
    series: (typeof chartDemoSeries)[number];
};

function ChartDemoPreview({ base, series }: ChartDemoPreviewProps) {
    const { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } =
        base === "base" ? BaseChart : UiSdkChart;
    const keys = series === "one" ? (["desktop"] as const) : (["desktop", "mobile"] as const);

    return (
        <ChartContainer config={config} className="w-[30rem] max-w-full">
            <BarChart data={data} accessibilityLayer margin={{ top: 8, right: 0, left: 0 }}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis tickLine={false} axisLine={false} tickMargin={8} width={32} />
                <ChartTooltip
                    cursor
                    content={(props) => (
                        <ChartTooltipContent
                            active={props.active}
                            payload={props.payload}
                            label={`${props.label} 2026`}
                        />
                    )}
                />
                <ChartLegend content={(props) => <ChartLegendContent payload={props.payload} />} />
                {keys.map((key) => (
                    <Bar key={key} dataKey={key} fill={`var(--color-${key})`} radius={4} />
                ))}
            </BarChart>
        </ChartContainer>
    );
}

export default ChartDemoPreview;
