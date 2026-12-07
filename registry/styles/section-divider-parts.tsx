import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

function SectionDivider({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="section-divider"
            className={cn("mx-auto max-w-7xl px-4 md:px-8", className)}
            {...props}
        >
            <hr className="h-px w-full border-none bg-border" />
        </div>
    );
}

export { SectionDivider };
