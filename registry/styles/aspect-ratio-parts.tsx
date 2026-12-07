import type { ComponentProps, CSSProperties } from "react";
import { cn } from "@/lib/utils";

type AspectRatioProps = ComponentProps<"div"> & {
    ratio?: number;
};

function AspectRatio({ ratio = 1, className, style, ...props }: AspectRatioProps) {
    return (
        <div
            data-slot="aspect-ratio"
            style={{ "--aspect-ratio": ratio, ...style } as CSSProperties}
            className={cn("relative aspect-(--aspect-ratio) w-full", className)}
            {...props}
        />
    );
}

export { AspectRatio };
