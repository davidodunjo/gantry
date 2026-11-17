---
title: Chart
description: Draws Recharts charts in the theme's colors. A shadcn-compatible Chart with the Untitled UI look.
base: base
component: true
---

# Chart

Draws Recharts charts in the theme's colors. Gantry's Chart keeps shadcn's wrapper, config and tooltip parts around Recharts 3, and takes Untitled UI's chart styling: horizontal grid lines only, quiet axis labels, round legend dots and a ringed active dot.

## Quick reference

```tsx
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import {
    type ChartConfig,
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart";

const chartConfig = {
    desktop: { label: "Desktop", color: "var(--foreground)" },
    mobile: { label: "Mobile", color: "color-mix(in srgb, var(--foreground) 30%, transparent)" },
} satisfies ChartConfig;

<ChartContainer config={chartConfig} className="aspect-auto h-60 w-full">
    <AreaChart data={chartData} margin={{ top: 8, left: 12, right: 12 }} accessibilityLayer>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Area
            dataKey="desktop"
            type="natural"
            fill="var(--color-desktop)"
            fillOpacity={0.08}
            stroke="var(--color-desktop)"
        />
    </AreaChart>
</ChartContainer>;
```

- Each config key becomes a CSS variable, `--color-<key>`, scoped to that chart. Use it in `fill` and `stroke`.
- `ChartContainer` is `aspect-video` by default. Pass `aspect-auto` with a height to size it yourself.
- Charts come from `recharts` directly. Gantry only wraps the container, tooltip and legend.
- Add `accessibilityLayer` to the chart so keyboard users can move between points.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/chart
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/chart.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add recharts cn
```

2. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Save the source in the [Source](#source) section as `components/ui/chart.tsx`.

4. Update the import paths to match your project.

## Usage

### Bar chart

```tsx
<ChartContainer config={chartConfig} className="aspect-auto h-60 w-full">
    <BarChart data={chartData} accessibilityLayer>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="desktop" fill="var(--color-desktop)" radius={6} />
        <Bar dataKey="mobile" fill="var(--color-mobile)" radius={6} />
    </BarChart>
</ChartContainer>
```

### Line chart with Untitled's active dot

```tsx
const activeDot = { r: 4, fill: "var(--card)", strokeWidth: 2 };

<Line
    dataKey="desktop"
    type="natural"
    stroke="var(--color-desktop)"
    strokeWidth={2}
    dot={false}
    activeDot={activeDot}
/>;
```

### Legend

```tsx
<ChartLegend content={<ChartLegendContent />} />
```

### Colors per theme

```tsx
const chartConfig = {
    revenue: { label: "Revenue", theme: { light: "#171717", dark: "#ececec" } },
} satisfies ChartConfig;
```

### Tooltip indicators

```tsx
<ChartTooltip content={<ChartTooltipContent indicator="line" />} />
```

## API reference

### ChartContainer

Accepts every native `<div>` attribute and wraps its child in Recharts' `ResponsiveContainer`.

| Prop               | Type                                | Default                       | Description                                 |
| ------------------ | ----------------------------------- | ----------------------------- | ------------------------------------------- |
| `config`           | `ChartConfig`                       | required                      | Labels, icons and colors per data key.      |
| `initialDimension` | `{ width: number; height: number }` | `{ width: 320, height: 200 }` | Size used before the container is measured. |
| `id`               | `string`                            | generated                     | Names the chart's scoped CSS variables.     |
| `className`        | `string`                            | none                          | Merged last, so its classes win conflicts.  |

### ChartConfig

`Record<string, { label?: ReactNode; icon?: ComponentType } & ({ color?: string } | { theme: { light: string; dark: string } })>`

### ChartTooltip, ChartLegend

Recharts' `Tooltip` and `Legend`, re-exported. Pass Gantry's content to `content`.

### ChartTooltipContent

| Prop             | Type                                               | Default | Description                                    |
| ---------------- | -------------------------------------------------- | ------- | ---------------------------------------------- |
| `indicator`      | `"dot" \| "line" \| "dashed"`                      | `"dot"` | Marker beside each series.                     |
| `hideLabel`      | `boolean`                                          | `false` | Hides the heading, such as the month.          |
| `hideIndicator`  | `boolean`                                          | `false` | Hides the markers.                             |
| `nameKey`        | `string`                                           | none    | Data key whose value names each row.           |
| `labelKey`       | `string`                                           | none    | Data key whose config label heads the tooltip. |
| `labelFormatter` | `(label, payload) => ReactNode`                    | none    | Formats the heading.                           |
| `formatter`      | `(value, name, item, index, payload) => ReactNode` | none    | Replaces a whole row.                          |
| `color`          | `string`                                           | none    | Overrides every marker's color.                |

### ChartLegendContent

| Prop       | Type      | Default | Description                         |
| ---------- | --------- | ------- | ----------------------------------- |
| `hideIcon` | `boolean` | `false` | Hides config icons, showing dots.   |
| `nameKey`  | `string`  | none    | Data key whose value names entries. |

### ChartStyle

Writes the scoped `--color-<key>` variables. `ChartContainer` renders it for you.

### Attributes

| Attribute                   | Set on    | Effect                                |
| --------------------------- | --------- | ------------------------------------- |
| `data-slot="chart"`         | Container | Set automatically.                    |
| `data-chart`                | Container | The chart id the color variables use. |
| `data-slot="chart-tooltip"` | Tooltip   | Set automatically.                    |
| `data-slot="chart-legend"`  | Legend    | Set automatically.                    |

## Variants

Chart has no variants. Pick a Recharts chart: `AreaChart`, `BarChart`, `LineChart`, `PieChart`, `RadarChart` or `RadialBarChart`.

## Sizes

`ChartContainer` is `aspect-video` by default. Axis text is 12px. The tooltip is 12px text with 12px by 8px padding and 8px corners. Legend text is 14px with 8px dots.

## Anatomy

```text
ChartContainer
└── <AreaChart | BarChart | LineChart | …>
    ├── CartesianGrid
    ├── XAxis, YAxis
    ├── ChartTooltip
    │   └── ChartTooltipContent
    ├── ChartLegend (optional)
    │   └── ChartLegendContent
    └── Area | Bar | Line (one per series)
```

## States

| State  | Look                                                                                                                       |
| ------ | -------------------------------------------------------------------------------------------------------------------------- |
| Hover  | Tooltip on `bg-popover` with `ring-border` and `shadow-lg`; cursor line in `stroke-border`, or a `bg-accent` band on bars. |
| Active | Lines and areas show the `activeDot` you pass.                                                                             |

## Required tokens

```css
@theme inline {
    --color-foreground: var(--foreground);
    --color-muted-foreground: var(--muted-foreground);
    --color-popover: var(--popover);
    --color-popover-foreground: var(--popover-foreground);
    --color-border: var(--border);
    --color-accent: var(--accent);
    --color-secondary: var(--secondary);
}

:root {
    --foreground: #171717;
    --muted-foreground: #171717b0;
    --border: #1717171f;
    --accent: #1717170d;
    --secondary: #1717170d;
}

.dark {
    --foreground: #ececec;
    --muted-foreground: #ecececa8;
    --border: #ececec24;
}
```

## Differences from shadcn

| Topic          | shadcn                               | Gantry                                                |
| -------------- | ------------------------------------ | ----------------------------------------------------- |
| Tooltip        | `bg-background`, border, `shadow-xl` | `bg-popover`, `ring-border`, `shadow-lg`, 12px by 8px |
| Tooltip values | Mono font                            | Sans with `tabular-nums`; mono is only for code       |
| Tooltip dot    | 10px square                          | 10px circle with a faint inset ring                   |
| Legend         | 12px text, square swatches           | 14px muted text, round dots, as Untitled's            |
| Grid           | `stroke-border/50`                   | `stroke-border`                                       |
| Bar cursor     | `fill-muted`                         | `fill-accent`                                         |

Untitled's tooltip is a dark solid. Gantry's theme is monochrome, so its series are shades of the foreground, and a dark tooltip would hide their markers. Gantry keeps the light popover surface for that reason.

## Rules

- Do add `accessibilityLayer` to every chart.
- Do color series from the config, with `var(--color-<key>)`, never with hex in the chart.
- Do keep series to shades of `--foreground`. The theme has no hues.
- Do not show more than four series in one chart.

## Source

`components/ui/chart.tsx`

```tsx
import { cn } from "cn";
import {
    type ComponentProps,
    type ComponentType,
    createContext,
    type CSSProperties,
    type ReactNode,
    useContext,
    useId,
    useMemo,
} from "react";
import * as RechartsPrimitive from "recharts";
import type { TooltipValueType } from "recharts";

const THEMES = { light: "", dark: ".dark" } as const;

const INITIAL_DIMENSION = { width: 320, height: 200 } as const;

type TooltipNameType = number | string;

type ChartConfig = Record<
    string,
    {
        label?: ReactNode;
        icon?: ComponentType;
    } & (
        | { color?: string; theme?: never }
        | { color?: never; theme: Record<keyof typeof THEMES, string> }
    )
>;

type ChartContextProps = {
    config: ChartConfig;
};

const ChartContext = createContext<ChartContextProps | null>(null);

function useChart() {
    const context = useContext(ChartContext);

    if (!context) {
        throw new Error("useChart must be used within a <ChartContainer />");
    }

    return context;
}

function ChartContainer({
    id,
    className,
    children,
    config,
    initialDimension = INITIAL_DIMENSION,
    ...props
}: ComponentProps<"div"> & {
    config: ChartConfig;
    children: ComponentProps<typeof RechartsPrimitive.ResponsiveContainer>["children"];
    initialDimension?: {
        width: number;
        height: number;
    };
}) {
    const uniqueId = useId();
    const chartId = `chart-${id ?? uniqueId.replace(/:/g, "")}`;

    return (
        <ChartContext.Provider value={{ config }}>
            <div
                data-slot="chart"
                data-chart={chartId}
                className={cn(
                    "flex aspect-video justify-center text-xs [&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-dot[stroke='#fff']]:stroke-transparent [&_.recharts-layer]:outline-hidden [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&_.recharts-radial-bar-background-sector]:fill-secondary [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-accent [&_.recharts-reference-line_[stroke='#ccc']]:stroke-border [&_.recharts-sector]:outline-hidden [&_.recharts-sector[stroke='#fff']]:stroke-transparent [&_.recharts-surface]:outline-hidden",
                    className,
                )}
                {...props}
            >
                <ChartStyle id={chartId} config={config} />
                <RechartsPrimitive.ResponsiveContainer initialDimension={initialDimension}>
                    {children}
                </RechartsPrimitive.ResponsiveContainer>
            </div>
        </ChartContext.Provider>
    );
}

function ChartStyle({ id, config }: { id: string; config: ChartConfig }) {
    const colorConfig = Object.entries(config).filter(
        ([, itemConfig]) => itemConfig.theme ?? itemConfig.color,
    );

    if (!colorConfig.length) {
        return null;
    }

    const css = Object.entries(THEMES)
        .map(([theme, prefix]) => {
            const variables = colorConfig
                .map(([key, itemConfig]) => {
                    const color =
                        itemConfig.theme?.[theme as keyof typeof itemConfig.theme] ??
                        itemConfig.color;
                    return color ? `  --color-${key}: ${color};` : null;
                })
                .join("\n");
            return `${prefix} [data-chart=${id}] {\n${variables}\n}`;
        })
        .join("\n");

    return <style dangerouslySetInnerHTML={{ __html: css }} />;
}

const ChartTooltip = RechartsPrimitive.Tooltip;

function ChartTooltipContent({
    active,
    payload,
    className,
    indicator = "dot",
    hideLabel = false,
    hideIndicator = false,
    label,
    labelFormatter,
    labelClassName,
    formatter,
    color,
    nameKey,
    labelKey,
}: ComponentProps<typeof RechartsPrimitive.Tooltip> &
    ComponentProps<"div"> & {
        hideLabel?: boolean;
        hideIndicator?: boolean;
        indicator?: "line" | "dot" | "dashed";
        nameKey?: string;
        labelKey?: string;
    } & Omit<
        RechartsPrimitive.DefaultTooltipContentProps<TooltipValueType, TooltipNameType>,
        "accessibilityLayer"
    >) {
    const { config } = useChart();

    const tooltipLabel = useMemo(() => {
        if (hideLabel || !payload?.length) {
            return null;
        }

        const [item] = payload;
        const key = `${labelKey ?? item?.dataKey ?? item?.name ?? "value"}`;
        const itemConfig = getPayloadConfigFromPayload(config, item, key);
        const value =
            !labelKey && typeof label === "string"
                ? (config[label]?.label ?? label)
                : itemConfig?.label;

        if (labelFormatter) {
            return (
                <div className={cn("font-medium", labelClassName)}>
                    {labelFormatter(value, payload)}
                </div>
            );
        }

        if (!value) {
            return null;
        }

        return <div className={cn("font-medium", labelClassName)}>{value}</div>;
    }, [label, labelFormatter, payload, hideLabel, labelClassName, config, labelKey]);

    if (!active || !payload?.length) {
        return null;
    }

    const nestLabel = payload.length === 1 && indicator !== "dot";

    return (
        <div
            data-slot="chart-tooltip"
            className={cn(
                "grid min-w-32 items-start gap-1.5 rounded-lg bg-popover px-3 py-2 text-xs text-popover-foreground shadow-lg ring-1 ring-border",
                className,
            )}
        >
            {!nestLabel ? tooltipLabel : null}
            <div className="grid gap-1.5">
                {payload
                    .filter((item) => item.type !== "none")
                    .map((item, index) => {
                        const key = `${nameKey ?? item.name ?? item.dataKey ?? "value"}`;
                        const itemConfig = getPayloadConfigFromPayload(config, item, key);
                        const indicatorColor = color ?? item.payload?.fill ?? item.color;

                        return (
                            <div
                                key={key}
                                className={cn(
                                    "flex w-full flex-wrap items-stretch gap-2 [&>svg]:h-2.5 [&>svg]:w-2.5 [&>svg]:text-muted-foreground",
                                    indicator === "dot" && "items-center",
                                )}
                            >
                                {formatter && item?.value !== undefined && item.name ? (
                                    formatter(item.value, item.name, item, index, item.payload)
                                ) : (
                                    <>
                                        {itemConfig?.icon ? (
                                            <itemConfig.icon />
                                        ) : (
                                            !hideIndicator && (
                                                <div
                                                    className={cn(
                                                        "shrink-0 rounded-[2px] border-(--color-border) bg-(--color-bg) ring-1 ring-foreground/10 ring-inset",
                                                        {
                                                            "size-2.5 rounded-full":
                                                                indicator === "dot",
                                                            "w-1": indicator === "line",
                                                            "w-0 border-[1.5px] border-dashed bg-transparent ring-0":
                                                                indicator === "dashed",
                                                            "my-0.5":
                                                                nestLabel && indicator === "dashed",
                                                        },
                                                    )}
                                                    style={
                                                        {
                                                            "--color-bg": indicatorColor,
                                                            "--color-border": indicatorColor,
                                                        } as CSSProperties
                                                    }
                                                />
                                            )
                                        )}
                                        <div
                                            className={cn(
                                                "flex flex-1 justify-between gap-4 leading-none",
                                                nestLabel ? "items-end" : "items-center",
                                            )}
                                        >
                                            <div className="grid gap-1.5">
                                                {nestLabel ? tooltipLabel : null}
                                                <span className="font-normal text-muted-foreground">
                                                    {itemConfig?.label ?? item.name}
                                                </span>
                                            </div>
                                            {item.value != null && (
                                                <span className="font-medium tabular-nums">
                                                    {typeof item.value === "number"
                                                        ? item.value.toLocaleString()
                                                        : String(item.value)}
                                                </span>
                                            )}
                                        </div>
                                    </>
                                )}
                            </div>
                        );
                    })}
            </div>
        </div>
    );
}

const ChartLegend = RechartsPrimitive.Legend;

function ChartLegendContent({
    className,
    hideIcon = false,
    payload,
    verticalAlign = "bottom",
    nameKey,
}: ComponentProps<"div"> & {
    hideIcon?: boolean;
    nameKey?: string;
} & RechartsPrimitive.DefaultLegendContentProps) {
    const { config } = useChart();

    if (!payload?.length) {
        return null;
    }

    return (
        <div
            data-slot="chart-legend"
            className={cn(
                "flex items-center justify-center gap-4",
                verticalAlign === "top" ? "pb-3" : "pt-3",
                className,
            )}
        >
            {payload
                .filter((item) => item.type !== "none")
                .map((item) => {
                    const key = `${nameKey ?? item.dataKey ?? "value"}`;
                    const itemConfig = getPayloadConfigFromPayload(config, item, key);

                    return (
                        <div
                            key={key}
                            className="flex items-center gap-2 text-sm font-normal text-muted-foreground [&>svg]:size-3 [&>svg]:text-muted-foreground"
                        >
                            {itemConfig?.icon && !hideIcon ? (
                                <itemConfig.icon />
                            ) : (
                                <div
                                    className="size-2 shrink-0 rounded-full ring-1 ring-foreground/10 ring-inset"
                                    style={{ backgroundColor: item.color }}
                                />
                            )}
                            {itemConfig?.label}
                        </div>
                    );
                })}
        </div>
    );
}

function getPayloadConfigFromPayload(config: ChartConfig, payload: unknown, key: string) {
    if (typeof payload !== "object" || payload === null) {
        return undefined;
    }

    const payloadPayload =
        "payload" in payload && typeof payload.payload === "object" && payload.payload !== null
            ? payload.payload
            : undefined;

    let configLabelKey: string = key;

    if (key in payload && typeof payload[key as keyof typeof payload] === "string") {
        configLabelKey = payload[key as keyof typeof payload] as string;
    } else if (
        payloadPayload &&
        key in payloadPayload &&
        typeof payloadPayload[key as keyof typeof payloadPayload] === "string"
    ) {
        configLabelKey = payloadPayload[key as keyof typeof payloadPayload] as string;
    }

    return configLabelKey in config ? config[configLabelKey] : config[key];
}

export {
    type ChartConfig,
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
    ChartLegend,
    ChartLegendContent,
    ChartStyle,
};
```

## Links

- Interactive page: `/components/chart`
- shadcn Chart: https://ui.shadcn.com/docs/components/base/chart
- Recharts: https://recharts.org
