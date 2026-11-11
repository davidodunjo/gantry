import { cn } from "cn";
import type { ReactNode } from "react";

type ShowcaseTileProps = {
    label?: string;
    className?: string;
    children: ReactNode;
};

function ShowcaseTile({ label, className, children }: ShowcaseTileProps) {
    return (
        <figure className="m-0 flex min-w-0 grow flex-col rounded-2xl bg-card shadow-xs ring-1 ring-border ring-inset">
            <div
                className={cn(
                    "grid min-h-28 flex-1 grid-cols-[minmax(0,1fr)] place-items-center p-4 sm:p-5",
                    className,
                )}
            >
                {children}
            </div>

            {label && (
                <figcaption className="px-4 pb-3 text-center text-[13px] text-muted-foreground">
                    {label}
                </figcaption>
            )}
        </figure>
    );
}

export default ShowcaseTile;
