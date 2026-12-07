import { Link } from "@tanstack/react-router";
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@ui-sdk/react/collapsible";
import { ChevronRight } from "@untitledui/icons";
import { componentLinks } from "@/configs/navigationConfig";

type DocsNavigationProps = { onNavigate?: () => void };

// The sidebar: Installation, then the collapsible Components section, whose title reads exactly
// like Installation. Items get a soft fill on hover and on the current page.
function DocsNavigation({ onNavigate }: DocsNavigationProps) {
    return (
        <nav className="flex flex-col gap-4">
            <Link
                to="/installation"
                onClick={onNavigate}
                className="block rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground outline-ring transition-colors duration-100 ease-linear hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 data-[status=active]:bg-accent data-[status=active]:text-accent-foreground"
            >
                Installation
            </Link>

            <Collapsible defaultOpen className="flex flex-col gap-1">
                <CollapsibleTrigger className="group/section flex cursor-pointer items-center gap-1 rounded-md px-3 py-1.5 text-sm font-medium text-accent-foreground outline-ring transition-colors duration-100 ease-linear focus-visible:outline-2 focus-visible:-outline-offset-2">
                    Components
                    <ChevronRight
                        aria-hidden="true"
                        // Folded, the chevron waits for hover or focus; unfolded it stays. Touch
                        // screens have no hover, so there it always shows.
                        className="size-3.5 transition-[rotate,opacity] duration-150 ease-out group-data-open/section:rotate-90 pointer-fine:not-group-data-open/section:not-group-hover/section:not-group-focus-visible/section:opacity-0"
                    />
                </CollapsibleTrigger>

                <CollapsiblePanel className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none">
                    <ul className="flex flex-col gap-0.5">
                        {componentLinks.map((componentLink) => (
                            <li key={componentLink.name}>
                                <Link
                                    {...componentLink.link}
                                    onClick={onNavigate}
                                    className="block rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground outline-ring transition-colors duration-100 ease-linear hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 data-[status=active]:bg-accent data-[status=active]:text-accent-foreground"
                                >
                                    {componentLink.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </CollapsiblePanel>
            </Collapsible>
        </nav>
    );
}

export default DocsNavigation;
