import type { ComponentProps, CSSProperties } from "react";
import { cn } from "@/lib/utils";

type AspectRatioProps = ComponentProps<"div"> & {
    // Width over height: 16 / 9, 1, 4 / 3.
    ratio?: number;
};

// Aspect Ratio is one CSS property, so both bases share this markup. Untitled UI has no equivalent.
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
