import { createFileRoute, Link } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";
import SampleDocs from "@/components/samples/component-page/SampleDocs";
import SampleStacked from "@/components/samples/component-page/SampleStacked";
import SampleWorkbench from "@/components/samples/component-page/SampleWorkbench";
import ThemeProvider from "@/contexts/theme-context/ThemeProvider";

const samples = [
    { id: "docs", label: "A · Docs" },
    { id: "workbench", label: "B · Workbench" },
    { id: "stacked", label: "C · Stacked" },
] as const;

type SampleId = (typeof samples)[number]["id"];

export const Route = createFileRoute("/samples/component-page")({
    validateSearch: (search): { sample: SampleId; base?: "base" } => ({
        sample: samples.some((sample) => sample.id === search.sample)
            ? (search.sample as SampleId)
            : "docs",
        ...(search.base === "base" ? { base: "base" as const } : {}),
    }),
    component: ComponentPageSamples,
});

// Three directions for the docs shell and component page. Kept after David picks one,
// as the record of what was tried.
function ComponentPageSamples() {
    const { sample, base = "ui-sdk" } = Route.useSearch();

    return (
        <ThemeProvider>
            <MotionConfig reducedMotion="user">
                {sample === "docs" && <SampleDocs base={base} />}
                {sample === "workbench" && <SampleWorkbench base={base} />}
                {sample === "stacked" && <SampleStacked base={base} />}

                <nav
                    aria-label="Samples"
                    className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 gap-1 rounded-[10px] bg-secondary p-1 shadow-lg ring-1 ring-border ring-inset"
                >
                    {samples.map((option) => (
                        <Link
                            key={option.id}
                            to="/samples/component-page"
                            search={(previous) => ({ ...previous, sample: option.id })}
                            aria-current={sample === option.id ? "page" : undefined}
                            className="rounded-md px-2.5 py-1.5 text-sm font-medium whitespace-nowrap text-muted-foreground transition-[color,background-color,box-shadow] duration-100 ease-linear hover:bg-background hover:text-secondary-foreground aria-[current=page]:bg-background aria-[current=page]:text-secondary-foreground aria-[current=page]:shadow-sm"
                        >
                            {option.label}
                        </Link>
                    ))}
                </nav>
            </MotionConfig>
        </ThemeProvider>
    );
}
