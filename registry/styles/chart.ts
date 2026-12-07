export const chartSeriesColors = [
    "var(--primary)",
    "var(--icon-hover)",
    "var(--icon)",
    "var(--input)",
    "var(--border)",
] as const;

export const chartClassName =
    "flex aspect-video justify-center text-xs [&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line]:stroke-border [&_.recharts-curve.recharts-tooltip-cursor]:stroke-input [&_.recharts-layer]:outline-hidden [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-foreground/6 [&_.recharts-rectangle.recharts-tooltip-cursor]:stroke-transparent [&_.recharts-reference-line_[stroke='#ccc']]:stroke-input [&_.recharts-sector]:outline-hidden [&_.recharts-sector[stroke='#fff']]:stroke-transparent [&_.recharts-surface]:outline-hidden";

export const chartLegendClassName =
    "flex flex-wrap items-center justify-center gap-x-3 gap-y-1 pt-3";

export const chartLegendItemClassName = "flex items-center gap-2 text-sm text-muted-foreground";

export const chartLegendDotClassName =
    "block size-2 shrink-0 rounded-full bg-(--dot) ring-[0.5px] ring-foreground/10 ring-inset";

export const chartTooltipClassName =
    "grid min-w-32 items-start gap-0.5 rounded-lg bg-tooltip px-3 py-2 text-xs leading-4.5 text-tooltip-foreground shadow-lg";

export const chartTooltipTitleClassName = "font-medium text-tooltip-foreground";

export const chartTooltipRowClassName =
    "flex items-center gap-2 text-tooltip-muted-foreground [&_[data-value]]:ms-auto [&_[data-value]]:font-medium [&_[data-value]]:text-tooltip-foreground [&_[data-value]]:tabular-nums";

export const chartTooltipDotClassName = "size-2 shrink-0 rounded-full bg-(--dot)";

export type ChartConfig = Record<
    string,
    {
        label?: string;
        color?: string;
    }
>;

export type ChartPayloadItem = {
    dataKey?: string | number | ((entry: never) => unknown);
    name?: string | number;
    value?: string | number | readonly (string | number)[];
    color?: string;
};
