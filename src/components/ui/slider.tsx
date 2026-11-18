import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import { cn } from "cn";
import { type HTMLMotionProps, motion } from "motion/react";
import type { CSSProperties } from "react";
import { transitions } from "@/design/motion";

const positionKeys = ["insetInlineStart", "bottom", "width", "height"] as const;

// Base UI positions the thumb and fill with inline percentages. Moving those into
// Motion's `animate` lets a click or a key press glide, while a drag stays instant.
function splitPosition(style: CSSProperties | undefined) {
    const rest: CSSProperties = { ...style };
    const position: Record<string, string> = {};
    for (const key of positionKeys) {
        const value = rest[key];
        if (typeof value === "string" && value.endsWith("%")) {
            position[key] = value;
            delete rest[key];
        }
    }
    return { rest, position };
}

function Slider({
    className,
    defaultValue,
    value,
    min = 0,
    max = 100,
    format,
    locale,
    valueLabel,
    ...props
}: SliderPrimitive.Root.Props & { valueLabel?: "top" | "bottom" }) {
    const thumbCount = Array.isArray(value)
        ? value.length
        : Array.isArray(defaultValue)
          ? defaultValue.length
          : 1;
    const formatter = new Intl.NumberFormat(locale, format);

    return (
        <SliderPrimitive.Root
            className={cn("w-full data-vertical:h-full data-vertical:w-auto", className)}
            data-slot="slider"
            defaultValue={defaultValue}
            value={value}
            min={min}
            max={max}
            format={format}
            locale={locale}
            {...props}
        >
            <SliderPrimitive.Control className="relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-horizontal:h-6 data-vertical:h-full data-vertical:min-h-40 data-vertical:w-6 data-vertical:flex-col">
                <SliderPrimitive.Track
                    data-slot="slider-track"
                    className="relative grow rounded-full bg-input select-none data-horizontal:h-2 data-horizontal:w-full data-vertical:h-full data-vertical:w-2"
                >
                    <SliderPrimitive.Indicator
                        data-slot="slider-range"
                        className="rounded-full bg-primary select-none data-horizontal:h-full data-vertical:w-full"
                        render={(indicatorProps, state) => {
                            const { rest, position } = splitPosition(indicatorProps.style);
                            return (
                                <motion.div
                                    {...(indicatorProps as HTMLMotionProps<"div">)}
                                    style={rest}
                                    initial={false}
                                    animate={position}
                                    transition={
                                        state.dragging ? transitions.instant : transitions.glide
                                    }
                                />
                            );
                        }}
                    />
                </SliderPrimitive.Track>
                {Array.from({ length: thumbCount }, (_, index) => (
                    <SliderPrimitive.Thumb
                        data-slot="slider-thumb"
                        key={index}
                        index={index}
                        className="block size-6 shrink-0 cursor-grab rounded-full bg-card shadow-md ring-2 ring-primary select-none ring-inset active:cursor-grabbing has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring data-disabled:pointer-events-none"
                        render={(thumbProps, state) => {
                            const { rest, position } = splitPosition(thumbProps.style);
                            const thumbValue = state.values[index];
                            return (
                                <motion.div
                                    {...(thumbProps as HTMLMotionProps<"div">)}
                                    style={rest}
                                    initial={false}
                                    animate={position}
                                    transition={
                                        state.dragging ? transitions.instant : transitions.glide
                                    }
                                >
                                    {thumbProps.children}
                                    {valueLabel && thumbValue !== undefined && (
                                        <span
                                            data-slot="slider-value"
                                            aria-hidden="true"
                                            className={cn(
                                                "pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap tabular-nums",
                                                valueLabel === "top" &&
                                                    "-top-2 -translate-y-full rounded-lg bg-card px-2 py-1.5 text-xs font-medium text-foreground/80 shadow-lg ring-1 ring-border ring-inset",
                                                valueLabel === "bottom" &&
                                                    "top-2 translate-y-full text-base font-medium text-foreground",
                                            )}
                                        >
                                            {formatter.format(thumbValue)}
                                        </span>
                                    )}
                                </motion.div>
                            );
                        }}
                    />
                ))}
            </SliderPrimitive.Control>
        </SliderPrimitive.Root>
    );
}

export { Slider };
