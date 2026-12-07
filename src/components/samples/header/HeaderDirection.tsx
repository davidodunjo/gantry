import { Button } from "@registry/bases/ui-sdk/ui/button";
import { Kbd, KbdGroup } from "@registry/bases/ui-sdk/ui/kbd";
import { Tooltip, TooltipContent, TooltipTrigger } from "@registry/bases/ui-sdk/ui/tooltip";
import { ChevronRight, Menu02, SearchLg } from "@untitledui/icons";
import type { ReactNode } from "react";
import ThemeToggle from "@/components/ThemeToggle";

export type HeaderDirectionId = "floating" | "search" | "title" | "bare";

const navItems = ["Popover", "Radio Group", "Select", "Separator", "Sheet"];

// A search box that opens the command palette: it looks like a field so it reads as "type here".
function SearchBox({ className = "" }: { className?: string }) {
    return (
        <button
            type="button"
            className={`flex h-8 cursor-pointer items-center gap-2 rounded-lg bg-background px-2.5 text-sm text-muted-foreground shadow-xs ring-1 ring-input transition-colors duration-100 ease-linear ring-inset hover:text-secondary-foreground ${className}`}
        >
            <SearchLg aria-hidden="true" className="size-4 text-icon" />
            <span className="flex-1 text-start">Search</span>
            <KbdGroup>
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>
            </KbdGroup>
        </button>
    );
}

function SearchButton() {
    return (
        <Tooltip>
            <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label="Search" />}>
                <SearchLg />
            </TooltipTrigger>
            <TooltipContent>
                Search
                <KbdGroup>
                    <Kbd variant="inverse">⌘</Kbd>
                    <Kbd variant="inverse">K</Kbd>
                </KbdGroup>
            </TooltipContent>
        </Tooltip>
    );
}

function MenuButton({ className }: { className?: string }) {
    return (
        <Tooltip>
            <TooltipTrigger
                render={
                    <Button
                        variant="ghost"
                        size="icon-xs"
                        aria-label="Menu"
                        className={className}
                    />
                }
            >
                <Menu02 />
            </TooltipTrigger>
            <TooltipContent>Menu</TooltipContent>
        </Tooltip>
    );
}

function Crumbs() {
    return (
        <span className="flex items-center gap-1.5 text-sm font-medium text-icon-hover">
            Components
            <ChevronRight aria-hidden="true" className="size-4 text-input" />
            <span className="text-secondary-foreground">Select</span>
        </span>
    );
}

function Mark() {
    return (
        <span className="flex items-center gap-2 text-sm font-medium text-foreground">
            <span className="grid size-6 place-items-center rounded-md bg-primary text-xs text-primary-foreground shadow-xs-skeuomorphic">
                G
            </span>
            Gantry
        </span>
    );
}

function Sidebar({ top, bottom }: { top?: ReactNode; bottom?: ReactNode }) {
    return (
        <aside className="flex w-52 shrink-0 flex-col gap-3 border-e p-3 max-lg:hidden">
            {top}
            <div className="flex flex-col gap-px">
                <span className="px-2 py-1 text-xs font-medium text-icon-hover">Components</span>
                {navItems.map((item) => (
                    <span
                        key={item}
                        aria-current={item === "Select" ? "page" : undefined}
                        className="rounded-md px-2 py-1.5 text-sm text-muted-foreground aria-[current=page]:bg-foreground/6 aria-[current=page]:text-foreground"
                    >
                        {item}
                    </span>
                ))}
            </div>
            {bottom && <div className="mt-auto">{bottom}</div>}
        </aside>
    );
}

function PageTitle() {
    return (
        <div className="flex flex-col gap-1">
            <h3 className="text-2xl font-medium tracking-tight text-foreground">Select</h3>
            <p className="text-sm text-muted-foreground">Pick one option from a list.</p>
        </div>
    );
}

// One header direction, drawn inside a slice of the docs page so its relation to the sidebar and
// the title shows.
function HeaderDirection({ direction }: { direction: HeaderDirectionId }) {
    if (direction === "floating") {
        // No bar: the path and the tools float as two small pills over the page.
        return (
            <div className="flex h-72 overflow-hidden rounded-xl bg-background ring-1 ring-border">
                <Sidebar top={<Mark />} />
                <div className="relative flex-1">
                    <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                        <span className="flex h-9 items-center gap-2 rounded-full bg-background/80 ps-2 pe-3 shadow-xs ring-1 ring-border backdrop-blur-md">
                            <MenuButton className="lg:hidden" />
                            <Crumbs />
                        </span>
                        <span className="flex h-9 items-center gap-1 rounded-full bg-background/80 px-1 shadow-xs ring-1 ring-border backdrop-blur-md">
                            <SearchButton />
                            <ThemeToggle />
                        </span>
                    </div>
                    <div className="px-6 pt-20">
                        <PageTitle />
                    </div>
                </div>
            </div>
        );
    }

    if (direction === "search") {
        // Search is the header: one field in the middle, the place stays in the sidebar.
        return (
            <div className="flex h-72 flex-col overflow-hidden rounded-xl bg-background ring-1 ring-border">
                <header className="grid h-14 shrink-0 grid-cols-[1fr_minmax(0,20rem)_1fr] items-center gap-3 border-b px-4">
                    <span className="flex items-center gap-2">
                        <MenuButton className="lg:hidden" />
                        <Mark />
                    </span>
                    <SearchBox />
                    <span className="justify-self-end">
                        <ThemeToggle />
                    </span>
                </header>
                <div className="flex min-h-0 flex-1">
                    <Sidebar />
                    <div className="flex-1 px-6 pt-8">
                        <PageTitle />
                    </div>
                </div>
            </div>
        );
    }

    if (direction === "title") {
        // The header is the page's toolbar: its title and its own control, nothing else.
        return (
            <div className="flex h-72 overflow-hidden rounded-xl bg-background ring-1 ring-border">
                <Sidebar top={<Mark />} bottom={<ThemeToggle />} />
                <div className="flex flex-1 flex-col">
                    <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b px-6">
                        <span className="flex items-center gap-2">
                            <MenuButton className="lg:hidden" />
                            <span className="text-sm font-medium text-foreground">Select</span>
                        </span>
                        <span className="flex items-center gap-1">
                            <SearchButton />
                            <span className="flex gap-0.5 rounded-lg bg-foreground/6 p-0.5 text-sm font-medium">
                                <span className="rounded-md bg-thumb px-2 py-1 text-foreground shadow-xs-skeuomorphic">
                                    UI SDK
                                </span>
                                <span className="px-2 py-1 text-muted-foreground">Base UI</span>
                            </span>
                        </span>
                    </header>
                    <div className="px-6 pt-8">
                        <PageTitle />
                    </div>
                </div>
            </div>
        );
    }

    // Bare: no top bar on desktop. The sidebar holds the mark, search and theme; the page starts
    // with its title. Phones get a thin bar with the menu and the page name.
    return (
        <div className="flex h-72 overflow-hidden rounded-xl bg-background ring-1 ring-border">
            <Sidebar
                top={
                    <div className="flex flex-col gap-3">
                        <Mark />
                        <SearchBox />
                    </div>
                }
                bottom={<ThemeToggle />}
            />
            <div className="flex flex-1 flex-col">
                <header className="flex h-12 shrink-0 items-center gap-2 border-b px-3 lg:hidden">
                    <MenuButton />
                    <span className="text-sm font-medium text-foreground">Select</span>
                </header>
                <div className="px-6 pt-8">
                    <PageTitle />
                </div>
            </div>
        </div>
    );
}

export default HeaderDirection;
