import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const skeletonClassName =
    "animate-pulse rounded-md bg-border motion-reduce:animate-none dark:bg-input";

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
