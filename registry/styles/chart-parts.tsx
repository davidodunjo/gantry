import {
    type ComponentProps,
    type CSSProperties,
    createContext,
    type ReactNode,
    useContext,
} from "react";
import * as RechartsPrimitive from "recharts";
import { cn } from "@/lib/utils";
import {
    type ChartConfig,
    type ChartPayloadItem,
    chartClassName,
    chartLegendClassName,
    chartLegendDotClassName,
    chartLegendItemClassName,
    chartSeriesColors,
    chartTooltipClassName,
    chartTooltipDotClassName,
    chartTooltipRowClassName,
    chartTooltipTitleClassName,
} from "./chart";

const ChartContext = createContext<{ config: ChartConfig } | null>(null);

function useChart() {
    const context = useContext(ChartContext);
    if (!context) throw new Error("Chart parts must be inside a ChartContainer.");
    return context;
}

// A series' label and colour, from the config.
function seriesOf(config: ChartConfig, key: string, index: number) {
    return {
        label: config[key]?.label ?? key,
        color: config[key]?.color ?? chartSeriesColors[index % chartSeriesColors.length],
    };
}

// Holds a chart: it turns the config into `--color-<key>` variables, applies Gantry's axis and grid
// look to recharts' output and keeps a 16:9 box. Put one recharts chart inside it; recharts'
// ResponsiveContainer sizes it. Chart has no
// behaviour a base could swap, so both bases share this markup.
function ChartContainer({
    config,
    className,
    children,
    ...props
}: Omit<ComponentProps<"div">, "children"> & {
    config: ChartConfig;
    children: ComponentProps<typeof RechartsPrimitive.ResponsiveContainer>["children"];
}) {
    // Every series colour is a custom property on the container: the keys come from the config, so
    // the lint cannot check them, but each one starts with "--color-".
    const variables = Object.fromEntries(
        Object.keys(config).map((key, index) => [
            `--color-${key}`,
            seriesOf(config, key, index).color,
        ]),
    );

    return (
        <ChartContext.Provider value={{ config }}>
            <div
                data-slot="chart"
                // oxlint-disable-next-line shadcn/no-inline-styles
                style={variables}
                className={cn(chartClassName, className)}
                {...props}
            >
                <RechartsPrimitive.ResponsiveContainer>
                    {children}
                </RechartsPrimitive.ResponsiveContainer>
            </div>
        </ChartContext.Provider>
    );
}

// The legend: a dot and a label for each series. Give it `payload` (as recharts' Legend does) or
// leave it out to list the whole config.
function ChartLegendContent({
    payload,
    className,
}: {
    payload?: readonly ChartPayloadItem[];
    className?: string;
}) {
    const { config } = useChart();
    const keys =
        payload?.map((item) =>
            String(typeof item.dataKey === "function" ? item.name : (item.dataKey ?? item.name)),
        ) ?? Object.keys(config);

    return (
        <ul data-slot="chart-legend" className={cn(chartLegendClassName, className)}>
            {keys.map((key) => {
                const series = seriesOf(config, key, Math.max(Object.keys(config).indexOf(key), 0));
                return (
                    <li key={key} className={chartLegendItemClassName}>
                        <span
                            aria-hidden="true"
                            className={chartLegendDotClassName}
                            style={{ "--dot": series.color } as CSSProperties}
                        />
                        {series.label}
                    </li>
                );
            })}
        </ul>
    );
}

// The tooltip: Untitled's dark chip with the hovered point's label over one line per series. Pass
// recharts' tooltip props through: `<ChartTooltip content={<ChartTooltipContent />} />`.
function ChartTooltipContent({
    active = true,
    payload,
    label,
    formatter,
    className,
}: {
    active?: boolean;
    payload?: readonly ChartPayloadItem[];
    label?: ReactNode;
    formatter?: (value: string | number, name: string) => ReactNode;
    className?: string;
}) {
    const { config } = useChart();
    if (!active || !payload?.length) return null;

    return (
        <div data-slot="chart-tooltip" className={cn(chartTooltipClassName, className)}>
            {label !== undefined && <p className={chartTooltipTitleClassName}>{label}</p>}
            <div className="grid gap-0.5">
                {payload.map((item, index) => {
                    const key = String(
                        (typeof item.dataKey === "function" ? undefined : item.dataKey) ??
                            item.name ??
                            index,
                    );
                    const series = seriesOf(
                        config,
                        key,
                        Math.max(Object.keys(config).indexOf(key), index),
                    );
                    const value = Array.isArray(item.value)
                        ? item.value.join("–")
                        : (item.value as string | number | undefined);
                    return (
                        <p key={key} className={chartTooltipRowClassName}>
                            <span
                                aria-hidden="true"
                                className={chartTooltipDotClassName}
                                style={{ "--dot": item.color ?? series.color } as CSSProperties}
                            />
                            {series.label}
                            <span data-value>
                                {formatter && value !== undefined
                                    ? formatter(value, series.label)
                                    : value}
                            </span>
                        </p>
                    );
                })}
            </div>
        </div>
    );
}

// recharts' own Tooltip and Legend; give them Gantry's content:
// `<ChartTooltip content={<ChartTooltipContent />} />`, `<ChartLegend content={<ChartLegendContent />} />`.
const ChartTooltip = RechartsPrimitive.Tooltip;
const ChartLegend = RechartsPrimitive.Legend;

export { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent };
