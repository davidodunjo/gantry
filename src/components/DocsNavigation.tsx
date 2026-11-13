import { Link } from "@tanstack/react-router";
import { ChevronRight } from "@untitledui/icons";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { componentLinks } from "@/configs/navigationConfig";

const linkClassName =
    "block py-2 text-[15px] tracking-[-0.01em] text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-foreground lg:py-1 lg:text-sm";

type DocsNavigationProps = { onNavigate?: () => void };

function DocsNavigation({ onNavigate }: DocsNavigationProps) {
    return (
        <nav>
            <Link to="/installation" className={linkClassName} onClick={onNavigate}>
                Installation
            </Link>
            <Link to="/principles" className={linkClassName} onClick={onNavigate}>
                Principles
            </Link>
            <Link to="/design-tokens" className={linkClassName} onClick={onNavigate}>
                Design tokens
            </Link>

            <Collapsible defaultOpen className="mt-6">
                <CollapsibleTrigger className="group/section mb-1.5 flex cursor-pointer items-center gap-0.5 rounded-sm text-sm tracking-[-0.01em] text-muted-foreground/70 transition-colors duration-100 ease-linear hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                    Components
                    <ChevronRight className="size-3.5 stroke-[2.25px] opacity-0 transition-[opacity,rotate] duration-150 ease-out group-hover/section:opacity-100 group-focus-visible/section:opacity-100 group-data-panel-open/section:rotate-90 pointer-coarse:opacity-100" />
                </CollapsibleTrigger>

                <CollapsibleContent>
                    <ul>
                        {componentLinks.map((componentLink) => (
                            <li key={componentLink.name}>
                                <Link
                                    {...componentLink.link}
                                    className={linkClassName}
                                    onClick={onNavigate}
                                >
                                    {componentLink.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </CollapsibleContent>
            </Collapsible>
        </nav>
    );
}

export default DocsNavigation;
