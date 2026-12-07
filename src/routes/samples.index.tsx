import { Badge } from "@registry/bases/ui-sdk/ui/badge";
import {
    Item,
    ItemActions,
    ItemContent,
    ItemDescription,
    ItemGroup,
    ItemTitle,
} from "@registry/bases/ui-sdk/ui/item";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "@untitledui/icons";
import ThemeToggle from "@/components/ThemeToggle";
import ThemeProvider from "@/contexts/theme-context/ThemeProvider";

// Every sample page, newest decisions first. `waiting` marks a page with a pick still to make.
const samples = [
    {
        to: "/samples/header-next",
        title: "Header, round two",
        description: "Four new top bars. D's floating path pill was picked.",
        waiting: false,
    },
    {
        to: "/samples/refinements",
        title: "Refinements",
        description: "Nine places where a clunky default becomes a natural one.",
        waiting: true,
    },
    {
        to: "/samples/header",
        title: "Header",
        description: "Three docs top bars with Untitled-style breadcrumbs. A was picked.",
        waiting: false,
    },
    {
        to: "/samples/duet-ideas",
        title: "Ideas from duet",
        description: "Seven approved patterns; the lower half is paused.",
        waiting: false,
    },
    {
        to: "/samples/density",
        title: "Density",
        description: "Batch 1's popups at three densities. Tight was picked.",
        waiting: false,
    },
    {
        to: "/samples/component-page",
        title: "Component page",
        description: "Three directions for the docs shell. Docs was picked.",
        waiting: false,
    },
] as const;

export const Route = createFileRoute("/samples/")({ component: SamplesIndex });

// The landing page for samples: one row per sample page.
function SamplesIndex() {
    return (
        <ThemeProvider>
            <main className="mx-auto flex max-w-xl flex-col gap-6 px-4 py-10">
                <header className="flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-1">
                        <h1 className="text-2xl font-medium tracking-tight text-foreground">
                            Samples
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Directions to pick from, and the record of what was tried.
                        </p>
                    </div>
                    <ThemeToggle />
                </header>
                <ItemGroup>
                    {samples.map((sample) => (
                        <Item
                            key={sample.to}
                            variant="muted"
                            render={
                                <Link
                                    to={sample.to}
                                    search={
                                        sample.to === "/samples/component-page"
                                            ? { sample: "docs" }
                                            : undefined
                                    }
                                />
                            }
                        >
                            <ItemContent>
                                <ItemTitle>{sample.title}</ItemTitle>
                                <ItemDescription>{sample.description}</ItemDescription>
                            </ItemContent>
                            <ItemActions>
                                {sample.waiting && <Badge variant="warning">Pick one</Badge>}
                                <ChevronRight aria-hidden="true" className="size-4 text-icon" />
                            </ItemActions>
                        </Item>
                    ))}
                </ItemGroup>
            </main>
        </ThemeProvider>
    );
}
