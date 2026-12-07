import type { SVGProps } from "react";
import { cn } from "@/lib/utils";
import { Circle } from "./background-pattern-shapes/circle";
import { Grid } from "./background-pattern-shapes/grid";
import { GridCheck } from "./background-pattern-shapes/grid-check";
import { Square } from "./background-pattern-shapes/square";

export const backgroundPatternNames = ["circle", "square", "grid", "grid-check"] as const;
export const backgroundPatternSizeNames = ["sm", "md", "lg"] as const;

const patterns = { circle: Circle, square: Square, grid: Grid, "grid-check": GridCheck };

type BackgroundPatternProps = Omit<SVGProps<SVGSVGElement>, "size"> & {
    pattern: (typeof backgroundPatternNames)[number];
    size?: (typeof backgroundPatternSizeNames)[number];
};

function BackgroundPattern({ pattern, size, className, ...props }: BackgroundPatternProps) {
    const Pattern = patterns[pattern] as (
        p: SVGProps<SVGSVGElement> & { size?: "sm" | "md" | "lg" },
    ) => React.ReactNode;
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
