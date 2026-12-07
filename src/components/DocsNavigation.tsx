import { Link } from "@tanstack/react-router";
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@ui-sdk/react/collapsible";
import { ChevronRight } from "@untitledui/icons";
import { componentLinks } from "@/configs/navigationConfig";

type DocsNavigationProps = { onNavigate?: () => void };

// The approved Docs sample's sidebar: a small section title, then items with a soft fill on hover
// and on the current page. The Components section collapses.
function DocsNavigation({ onNavigate }: DocsNavigationProps) {
    return (
        <nav>
            <Collapsible defaultOpen className="flex flex-col gap-1">
                <CollapsibleTrigger className="group/section flex cursor-pointer items-center gap-1 rounded-md px-3 py-1 text-xs font-medium text-icon-hover outline-ring transition-colors duration-100 ease-linear hover:text-muted-foreground focus-visible:outline-2 focus-visible:-outline-offset-2">
                    Components
                    <ChevronRight
                        aria-hidden="true"
                        className="size-3.5 transition-[rotate] duration-150 ease-out group-data-open/section:rotate-90"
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
