import { useLocation } from "@tanstack/react-router";
import { ChevronRight } from "@untitledui/icons";
import DocsMobileMenu from "@/components/DocsMobileMenu";
import DocsSearch from "@/components/DocsSearch";
import ThemeToggle from "@/components/ThemeToggle";
import { componentLinks } from "@/configs/navigationConfig";
import { cn } from "@/lib/utils";

function DocsHeader() {
    const { pathname } = useLocation();
    const currentComponent = componentLinks.find(
        (componentLink) => componentLink.link.to === pathname,
    );

    return (
        <header className="pointer-events-none sticky top-0 z-20 flex items-center justify-between gap-3 px-3 pt-3 lg:px-4 lg:pt-4">
            <nav
                aria-label="Breadcrumbs"
                className={cn(
                    "pointer-events-auto flex h-8 min-w-0 items-center gap-2 rounded-full bg-accent text-sm font-medium",
                    currentComponent ? "ps-2 pe-3 lg:ps-3" : "w-8 justify-center lg:hidden",
                )}
            >
                <DocsMobileMenu />
                {currentComponent ? (
                    <>
                        <span className="text-icon-hover">Components</span>
                        <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-input" />
                        <span aria-current="page" className="truncate text-secondary-foreground">
                            {currentComponent.name}
                        </span>
                    </>
                ) : null}
            </nav>

            <div className="pointer-events-auto ms-auto flex shrink-0 items-center gap-2">
                <DocsSearch />
                <ThemeToggle />
            </div>
        </header>
    );
}

export default DocsHeader;
