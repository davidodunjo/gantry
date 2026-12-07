import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@registry/bases/ui-sdk/ui/breadcrumb";
import { Link, useLocation } from "@tanstack/react-router";
import { HomeLine } from "@untitledui/icons";
import DocsMobileMenu from "@/components/DocsMobileMenu";
import ThemeToggle from "@/components/ThemeToggle";
import { componentLinks } from "@/configs/navigationConfig";

// The top bar: Untitled's text breadcrumbs (header sample A), the theme toggle, and on phones the
// menu button.
function DocsHeader() {
    const { pathname } = useLocation();
    const currentComponent = componentLinks.find(
        (componentLink) => componentLink.link.to === pathname,
    );

    return (
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-3 border-b bg-background/90 px-4 backdrop-blur-md lg:px-6">
            <div className="flex min-w-0 items-center gap-2">
                <DocsMobileMenu />
                <Breadcrumb className="min-w-0">
                    <BreadcrumbList className="flex-nowrap">
                        <BreadcrumbItem>
                            <BreadcrumbLink render={<Link to="/" />} aria-label="Gantry home">
                                <HomeLine aria-hidden="true" className="size-5 text-icon" />
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                        {currentComponent && (
                            <>
                                <BreadcrumbSeparator />
                                <BreadcrumbItem>Components</BreadcrumbItem>
                                <BreadcrumbSeparator />
                                <BreadcrumbItem className="min-w-0">
                                    <BreadcrumbPage className="truncate">
                                        {currentComponent.name}
                                    </BreadcrumbPage>
                                </BreadcrumbItem>
                            </>
                        )}
                    </BreadcrumbList>
                </Breadcrumb>
            </div>

            <ThemeToggle />
        </header>
    );
}

export default DocsHeader;
