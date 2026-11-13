import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, XAxis } from "recharts";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import {
    type ChartConfig,
    ChartContainer,
    ChartLegend,
    ChartLegendContent,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart";

const typeOptions = ["area", "bar", "line"] as const;
const indicatorOptions = ["dot", "line", "dashed"] as const;

const chartData = [
    { month: "Jan", desktop: 186, mobile: 80 },
    { month: "Feb", desktop: 305, mobile: 200 },
    { month: "Mar", desktop: 237, mobile: 120 },
    { month: "Apr", desktop: 273, mobile: 190 },
    { month: "May", desktop: 209, mobile: 130 },
    { month: "Jun", desktop: 314, mobile: 240 },
];

const chartConfig = {
    desktop: { label: "Desktop", color: "var(--foreground)" },
    mobile: { label: "Mobile", color: "color-mix(in srgb, var(--foreground) 30%, transparent)" },
} satisfies ChartConfig;

const chartMargin = { top: 8, left: 12, right: 12 };

const activeDot = { r: 4, fill: "var(--card)", strokeWidth: 2 };

const containerClassName = "aspect-auto h-60 w-xl max-w-full";

export const Route = createFileRoute("/_docs/components/chart")({ component: ChartPage });

function ChartPage() {
    const [type, setType] = useState<(typeof typeOptions)[number]>("area");
    const [indicator, setIndicator] = useState<(typeof indicatorOptions)[number]>("dot");
    const indicatorProp = indicator === "dot" ? "" : ` indicator="${indicator}"`;
    const sharedCode = `<CartesianGrid vertical={false} /><XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} /><ChartTooltip content={<ChartTooltipContent${indicatorProp} />} /><ChartLegend content={<ChartLegendContent />} />`;
    const seriesCode = {
        area: '<Area dataKey="mobile" type="natural" stackId="a" fill="var(--color-mobile)" fillOpacity={0.2} stroke="var(--color-mobile)" activeDot={activeDot} /><Area dataKey="desktop" type="natural" stackId="a" fill="var(--color-desktop)" fillOpacity={0.08} stroke="var(--color-desktop)" activeDot={activeDot} />',
        bar: '<Bar dataKey="desktop" fill="var(--color-desktop)" radius={6} /><Bar dataKey="mobile" fill="var(--color-mobile)" radius={6} />',
        line: '<Line dataKey="desktop" type="natural" stroke="var(--color-desktop)" strokeWidth={2} dot={false} activeDot={activeDot} /><Line dataKey="mobile" type="natural" stroke="var(--color-mobile)" strokeWidth={2} dot={false} activeDot={activeDot} />',
    }[type];
    const chartTag = { area: "AreaChart", bar: "BarChart", line: "LineChart" }[type];
    const sharedParts = [
        <CartesianGrid key="grid" vertical={false} />,
        <XAxis key="axis" dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />,
        <ChartTooltip key="tooltip" content={<ChartTooltipContent indicator={indicator} />} />,
        <ChartLegend key="legend" content={<ChartLegendContent />} />,
    ];
    const chart = {
        area: (
            <AreaChart data={chartData} margin={chartMargin} accessibilityLayer>
                {sharedParts}
                <Area
                    dataKey="mobile"
                    type="natural"
                    stackId="a"
                    fill="var(--color-mobile)"
                    fillOpacity={0.2}
                    stroke="var(--color-mobile)"
                    activeDot={activeDot}
                />
                <Area
                    dataKey="desktop"
                    type="natural"
                    stackId="a"
                    fill="var(--color-desktop)"
                    fillOpacity={0.08}
                    stroke="var(--color-desktop)"
                    activeDot={activeDot}
                />
            </AreaChart>
        ),
        bar: (
            <BarChart data={chartData} margin={chartMargin} accessibilityLayer>
                {sharedParts}
                <Bar dataKey="desktop" fill="var(--color-desktop)" radius={6} />
                <Bar dataKey="mobile" fill="var(--color-mobile)" radius={6} />
            </BarChart>
        ),
        line: (
            <LineChart data={chartData} margin={chartMargin} accessibilityLayer>
                {sharedParts}
                <Line
                    dataKey="desktop"
                    type="natural"
                    stroke="var(--color-desktop)"
                    strokeWidth={2}
                    dot={false}
                    activeDot={activeDot}
                />
                <Line
                    dataKey="mobile"
                    type="natural"
                    stroke="var(--color-mobile)"
                    strokeWidth={2}
                    dot={false}
                    activeDot={activeDot}
                />
            </LineChart>
        ),
    }[type];

    return (
        <ComponentPage name="Chart" description="Draws Recharts charts in the theme's colors.">
            <ComponentPlayground
                code={`<ChartContainer config={chartConfig} className="${containerClassName}"><${chartTag} data={chartData} margin={{ top: 8, left: 12, right: 12 }} accessibilityLayer>${sharedCode}${seriesCode}</${chartTag}></ChartContainer>`}
                tall
                controls={
                    <>
                        <PlaygroundControl
                            label="Type"
                            options={typeOptions}
                            value={type}
                            onChange={setType}
                        />
                        <PlaygroundControl
                            label="Indicator"
                            options={indicatorOptions}
                            value={indicator}
                            onChange={setIndicator}
                        />
                    </>
                }
            >
                <ChartContainer config={chartConfig} className={containerClassName}>
                    {chart}
                </ChartContainer>
            </ComponentPlayground>
        </ComponentPage>
    );
}
