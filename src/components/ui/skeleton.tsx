import { cn } from "cn";
import type { ComponentProps } from "react";

function Skeleton({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="skeleton"
            aria-hidden="true"
            className={cn(
                "relative isolate overflow-hidden rounded-md bg-secondary before:absolute before:inset-0 before:animate-shimmer before:bg-linear-to-r before:from-transparent before:via-wash-strong before:to-transparent motion-reduce:before:hidden",
                className,
            )}
            {...props}
        />
    );
}

export { Skeleton };
