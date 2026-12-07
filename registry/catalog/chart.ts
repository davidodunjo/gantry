import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const chartCatalogEntry = defineCatalogEntry({
    name: "chart",
    title: "Chart",
    description: "A recharts chart in Gneiss's frame, colours, legend and tooltip.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "ChartContainer",
            slot: "chart",
            element: "div",
            children: ["ChartTooltipContent", "ChartLegendContent"],
        },
        { name: "ChartTooltipContent", slot: "chart-tooltip", element: "div", children: [] },
        { name: "ChartLegendContent", slot: "chart-legend", element: "ul", children: [] },
    ],
    props: z.object({
        config: z
            .record(
                z.string(),
                z.object({
                    label: z.string().optional(),
                    color: z
                        .string()
                        .optional()
                        .describe("Any CSS colour; defaults to a mono step."),
                }),
            )
            .describe("One entry per series; each becomes the variable --color-<key>."),
    }),
    configurable: [],
    guidance: {
        useWhen: [
            "Plotting data with recharts: wrap the chart so colours, axes, legend and tooltip match.",
        ],
        avoidWhen: [
            { when: "One value against a limit", instead: "Progress or Progress Circle" },
            { when: "Exact figures people compare", instead: "Table" },
        ],
        rules: [
            "Put one recharts chart in ChartContainer; give ChartTooltip and ChartLegend Gneiss's content parts.",
            "Fill series with var(--color-<key>); never hard-code a colour.",
            "Give the chart an aria-label (or a table beside it) so it is readable without sight.",
        ],
    },
    examples: [
        {
            name: "Bar chart",
            description: "Bars with a grid, month axis, tooltip and legend.",
            code: '<ChartContainer config={{ desktop: { label: "Desktop" } }}><BarChart data={data}><CartesianGrid vertical={false} /><XAxis dataKey="month" tickLine={false} axisLine={false} /><ChartTooltip content={<ChartTooltipContent />} /><ChartLegend content={<ChartLegendContent />} /><Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} /></BarChart></ChartContainer>',
        },
    ],
});
