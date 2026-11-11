import { cn } from "cn";
import type { ReactNode } from "react";

const tileBasisClassNames = {
    1: "*:basis-full",
    2: "*:basis-full sm:*:basis-[calc(50%-0.25rem)]",
} as const;

type ShowcaseTilesProps = {
    columns: keyof typeof tileBasisClassNames;
    children: ReactNode;
};

function ShowcaseTiles({ columns, children }: ShowcaseTilesProps) {
    return (
        <div className={cn("flex flex-wrap gap-2", tileBasisClassNames[columns])}>{children}</div>
    );
}

export default ShowcaseTiles;
