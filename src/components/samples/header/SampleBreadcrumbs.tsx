import { ChevronRight, HomeLine } from "@untitledui/icons";
import { cn } from "@/lib/utils";

const trail = ["Components", "Select"] as const;

type SampleBreadcrumbsProps = {
    // text: Untitled's text breadcrumbs. button: each crumb a small button, the current one filled.
    // workspace: a logo tile and the site name lead, as in Untitled's account breadcrumbs.
    variant: "text" | "button" | "workspace";
};

// Untitled UI's breadcrumbs: chevron dividers in the input grey, quiet 14px links that darken on
// hover, and the current page in the foreground colour.
function SampleBreadcrumbs({ variant }: SampleBreadcrumbsProps) {
    const isButton = variant === "button";
    const crumbClassName = cn(
        "rounded-md text-sm font-medium whitespace-nowrap text-icon-hover transition-colors duration-100 ease-linear hover:text-secondary-foreground",
        isButton && "px-1.5 py-1 hover:bg-accent",
    );

    return (
        <nav aria-label="Breadcrumbs">
            <ol className={cn("flex items-center", isButton ? "gap-1" : "gap-2")}>
                <li className={cn("flex items-center", isButton ? "gap-1" : "gap-2")}>
                    {variant === "workspace" ? (
                        <span className="flex items-center gap-2">
                            <span className="grid size-6 place-items-center rounded-md bg-primary text-xs font-medium text-primary-foreground shadow-xs-skeuomorphic">
                                G
                            </span>
                            <span className="text-sm font-medium text-foreground">Gantry</span>
                        </span>
                    ) : (
                        <span
                            className={cn(
                                "text-icon hover:text-icon-hover",
                                isButton && "rounded-md p-1 hover:bg-accent",
                            )}
                        >
                            <HomeLine className="size-5" />
                        </span>
                    )}
                    <ChevronRight className="size-4 shrink-0 stroke-[2.25px] text-input" />
                </li>

                {trail.map((crumb, crumbIndex) => {
                    const isCurrent = crumbIndex === trail.length - 1;

                    return (
                        <li
                            key={crumb}
                            className={cn("flex items-center", isButton ? "gap-1" : "gap-2")}
                        >
                            <span
                                aria-current={isCurrent ? "page" : undefined}
                                className={cn(
                                    crumbClassName,
                                    isCurrent && "text-foreground hover:text-foreground",
                                    isCurrent && isButton && "bg-accent",
                                )}
                            >
                                {crumb}
                            </span>
                            {!isCurrent && (
                                <ChevronRight className="size-4 shrink-0 stroke-[2.25px] text-input" />
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}

export default SampleBreadcrumbs;
