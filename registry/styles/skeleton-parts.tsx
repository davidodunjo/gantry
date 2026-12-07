import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// Skeleton's look. Untitled UI has no skeleton, so it borrows Untitled's bg-quaternary (neutral-200,
// dark neutral-700), the colour of its progress track, with its 8px radius and a gentle pulse.
const skeletonClassName =
    "animate-pulse rounded-md bg-border motion-reduce:animate-none dark:bg-input";

// Skeleton has no behaviour to swap, so both bases share this markup.
function Skeleton({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="skeleton"
            aria-hidden="true"
            className={cn(skeletonClassName, className)}
            {...props}
        />
    );
}

export { Skeleton };
