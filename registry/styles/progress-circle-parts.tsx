import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
    type ProgressCircleSize,
    progressCircleBarClassName,
    progressCircleLabelVariants,
    type progressCircleShapeNames,
    progressCircleSizes,
    progressCircleTrackClassName,
    progressCircleValueVariants,
} from "./progress-circle";

type ProgressCircleProps = Omit<ComponentProps<"div">, "children"> & {
    value: number;
    min?: number;
    max?: number;
    size?: ProgressCircleSize;
    shape?: (typeof progressCircleShapeNames)[number];
    label?: string;
    children?: ReactNode;
};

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
    const percentage = max === min ? 0 : Math.round(((clamped - min) * 100) / (max - min));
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
    const renderStroke = (className: string, strokeDashoffset?: number) =>
        isHalf ? (
            <path d={arc} className={className} strokeDashoffset={strokeDashoffset} {...shared} />
        ) : (
            <circle
                cx={center}
                cy={center}
                r={radius}
                className={className}
                strokeDashoffset={strokeDashoffset}
                {...shared}
            />
        );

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
                {renderStroke(progressCircleTrackClassName)}
                {renderStroke(progressCircleBarClassName, 100 - percentage)}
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
