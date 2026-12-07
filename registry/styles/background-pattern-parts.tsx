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

// Untitled's four decorative backdrops, drawn in the border colour and faded toward the edges by a
// radial mask. They are decoration: hidden from assistive tech and ignoring the pointer. Grid Check
// has no `lg`, so it falls back to `md`. No behaviour, so both bases re-export this markup.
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
