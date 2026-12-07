import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
    type ProgressCircleSize,
    progressCircleBarClassName,
    progressCircleLabelVariants,
    progressCircleSizes,
    progressCircleTrackClassName,
    progressCircleValueVariants,
} from "./progress-circle";

type ProgressCircleProps = Omit<ComponentProps<"div">, "children"> & {
    value: number;
    min?: number;
    max?: number;
    size?: ProgressCircleSize;
    shape?: "circle" | "half";
    label?: string;
    // Replaces the centred percentage.
    children?: ReactNode;
};

// Progress Circle has no behaviour a library supplies, so the UI SDK and Base UI versions are
// the same markup over shared styles.
function ProgressCircle({
    value,
    min = 0,
    max = 100,
    size = "default",
    shape = "circle",
    label,
    className,
    children,
    ...props
}: ProgressCircleProps) {
    const { strokeWidth, radius } = progressCircleSizes[size];
    const clamped = Math.min(Math.max(value, min), max);
    const percentage = Math.round(((clamped - min) * 100) / (max - min));
    const diameter = 2 * radius + strokeWidth;
    const center = diameter / 2;
    const isHalf = shape === "half";
    const height = isHalf ? radius + strokeWidth : diameter;
    const arc = `M ${center - radius} ${center} A ${radius} ${radius} 0 0 1 ${center + radius} ${center}`;
    const shared = {
        fill: "none",
        strokeWidth,
        pathLength: 100,
        strokeDasharray: 100,
        strokeLinecap: "round" as const,
    };

    return (
        <div
            data-slot="progress-circle"
            data-size={size}
            data-shape={shape}
            role="progressbar"
            aria-valuenow={value}
            aria-valuemin={min}
            aria-valuemax={max}
            className={cn("relative flex w-max items-center justify-center", className)}
            {...props}
        >
            <svg
                aria-hidden="true"
                className={isHalf ? undefined : "-rotate-90"}
                width={diameter}
                height={height}
                viewBox={`0 0 ${diameter} ${height}`}
            >
                {isHalf ? (
                    <>
                        <path d={arc} className={progressCircleTrackClassName} {...shared} />
                        <path
                            d={arc}
                            className={progressCircleBarClassName}
                            strokeDashoffset={100 - percentage}
                            {...shared}
                        />
                    </>
                ) : (
                    <>
                        <circle
                            cx={center}
                            cy={center}
                            r={radius}
                            className={progressCircleTrackClassName}
                            {...shared}
                        />
                        <circle
                            cx={center}
                            cy={center}
                            r={radius}
                            className={progressCircleBarClassName}
                            strokeDashoffset={100 - percentage}
                            {...shared}
                        />
                    </>
                )}
            </svg>
            <div
                className={cn(
                    "absolute text-center",
                    isHalf && "inset-x-0 bottom-0 flex flex-col items-center",
                )}
            >
                {label && size !== "xs" && (
                    <div className={progressCircleLabelVariants({ size })}>{label}</div>
                )}
                <div className={progressCircleValueVariants({ size })}>
                    {children ?? `${percentage}%`}
                </div>
            </div>
        </div>
    );
}

export { ProgressCircle };
