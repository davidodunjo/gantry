import type { ReactNode, SVGProps } from "react";
import { cn } from "@/lib/utils";
import { Circle } from "./background-pattern-shapes/circle";
import { Grid } from "./background-pattern-shapes/grid";
import { GridCheck } from "./background-pattern-shapes/grid-check";
import { Square } from "./background-pattern-shapes/square";

export const backgroundPatternNames = ["circle", "square", "grid", "grid-check"] as const;
export const backgroundPatternSizeNames = ["sm", "md", "lg"] as const;

type PatternProps = Omit<SVGProps<SVGSVGElement>, "size"> & {
    size?: (typeof backgroundPatternSizeNames)[number];
};

const patterns: Record<
    (typeof backgroundPatternNames)[number],
    (props: PatternProps) => ReactNode
> = {
    circle: Circle,
    square: Square,
    grid: Grid,
    "grid-check": ({ size, ...props }) => (
        <GridCheck size={size === "lg" ? "md" : size} {...props} />
    ),
};

type BackgroundPatternProps = PatternProps & {
    pattern: (typeof backgroundPatternNames)[number];
};

function BackgroundPattern({ pattern, size, className, ...props }: BackgroundPatternProps) {
    const Pattern = patterns[pattern];
    return (
        <span
            data-slot="background-pattern"
            data-pattern={pattern}
            aria-hidden="true"
            className={cn("pointer-events-none inline-flex", className)}
        >
            <Pattern size={size} {...props} />
        </span>
    );
}

export { BackgroundPattern };
