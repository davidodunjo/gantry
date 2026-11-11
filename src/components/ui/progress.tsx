import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import { cn } from "cn";
import { type HTMLMotionProps, motion } from "motion/react";
import { createContext, useContext } from "react";

const fillTransition = { type: "spring", bounce: 0, duration: 0.5 } as const;

const ProgressPercentContext = createContext<number | null>(null);

function Progress({
    className,
    children,
    value,
    min = 0,
    max = 100,
    ...props
}: ProgressPrimitive.Root.Props) {
    const percent = value === null ? null : ((value - min) / (max - min)) * 100;

    return (
        <ProgressPercentContext value={percent}>
            <ProgressPrimitive.Root
                value={value}
                min={min}
                max={max}
                data-slot="progress"
                className={cn("relative flex flex-wrap gap-2", className)}
                {...props}
            >
                {children}
                <ProgressTrack>
                    <ProgressIndicator />
                </ProgressTrack>
            </ProgressPrimitive.Root>
        </ProgressPercentContext>
    );
}

function ProgressTrack({ className, ...props }: ProgressPrimitive.Track.Props) {
    return (
        <ProgressPrimitive.Track
            className={cn(
                "relative flex h-2 w-full items-center overflow-hidden rounded-md bg-input rtl:-scale-x-100",
                className,
            )}
            data-slot="progress-track"
            {...props}
        />
    );
}

function ProgressIndicator({ className, ...props }: ProgressPrimitive.Indicator.Props) {
    return (
        <ProgressPrimitive.Indicator
            data-slot="progress-indicator"
            className={cn("h-full rounded-md bg-primary", className)}
            render={({ style, ...indicatorProps }) => (
                <motion.div
                    {...(indicatorProps as HTMLMotionProps<"div">)}
                    style={{ ...style, width: "100%" }}
                    initial={false}
                    animate={{ x: `${Number.parseFloat(String(style?.width ?? 0)) - 100}%` }}
                    transition={fillTransition}
                />
            )}
            {...props}
        />
    );
}

function ProgressLabel({ className, ...props }: ProgressPrimitive.Label.Props) {
    return (
        <ProgressPrimitive.Label
            className={cn("text-sm font-medium text-foreground/80", className)}
            data-slot="progress-label"
            {...props}
        />
    );
}

function ProgressValue({
    className,
    floating,
    ...props
}: ProgressPrimitive.Value.Props & { floating?: "top" | "bottom" }) {
    const percent = useContext(ProgressPercentContext);
    const placementClassName = {
        inline: "ms-auto text-sm",
        top: "absolute -top-2 -translate-x-1/2 -translate-y-full rounded-lg bg-card px-3 py-2 text-xs font-medium shadow-lg ring-1 ring-border ring-inset",
        bottom: "absolute -bottom-2 -translate-x-1/2 translate-y-full rounded-lg bg-card px-3 py-2 text-xs font-medium shadow-lg ring-1 ring-border ring-inset",
    }[floating ?? "inline"];

    return (
        <ProgressPrimitive.Value
            className={cn(
                "font-medium text-foreground/80 tabular-nums",
                placementClassName,
                className,
            )}
            data-slot="progress-value"
            render={
                floating ? (
                    <motion.span
                        initial={false}
                        animate={{ insetInlineStart: `${percent ?? 0}%` }}
                        transition={fillTransition}
                    />
                ) : undefined
            }
            {...props}
        />
    );
}

export { Progress, ProgressTrack, ProgressIndicator, ProgressLabel, ProgressValue };
