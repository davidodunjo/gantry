import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// Untitled's section divider: a 1px rule in the border colour inside a 1280px column. No behaviour,
// so both bases re-export this markup.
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
