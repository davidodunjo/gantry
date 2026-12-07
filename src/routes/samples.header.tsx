import { createFileRoute } from "@tanstack/react-router";
import SampleBreadcrumbs from "@/components/samples/header/SampleBreadcrumbs";
import ThemeToggle from "@/components/ThemeToggle";
import ThemeProvider from "@/contexts/theme-context/ThemeProvider";
import { cn } from "@/lib/utils";

const samples = [
    {
        id: "text",
        title: "A · Text",
        bet: "Untitled's text breadcrumbs: home icon, chevrons, the current page in full colour. Bottom border kept.",
        headerClassName: "border-b",
    },
    {
        id: "button",
        title: "B · Button",
        bet: "Each crumb is a small button and the current one sits on a soft fill. No border: the bar floats.",
        headerClassName: "",
    },
    {
        id: "workspace",
        title: "C · Workspace",
        bet: "A Gantry tile and name lead the trail, like Untitled's account breadcrumbs. No border.",
        headerClassName: "",
    },
] as const;

export const Route = createFileRoute("/samples/header")({ component: HeaderSamples });

// Three directions for the docs top bar, each a real-width header over a strip of page.
function HeaderSamples() {
    return (
        <ThemeProvider>
            <main className="flex flex-col gap-10 py-10">
                <header className="px-4 lg:px-6">
                    <h1 className="text-2xl font-medium tracking-tight text-foreground">Header</h1>
                    <p className="text-sm text-muted-foreground">
                        The docs top bar and its breadcrumbs.
                    </p>
                </header>

                {samples.map((sample) => (
                    <section key={sample.id} className="flex flex-col gap-3">
                        <div className="flex flex-col gap-0.5 px-4 lg:px-6">
                            <h2 className="text-sm font-medium text-foreground">{sample.title}</h2>
                            <p className="text-sm text-muted-foreground">{sample.bet}</p>
                        </div>

                        <div className="overflow-hidden bg-secondary/40">
                            <div
                                className={cn(
                                    "flex h-14 items-center justify-between gap-3 bg-background/90 px-4 backdrop-blur-md lg:px-6",
                                    sample.headerClassName,
                                )}
                            >
                                <SampleBreadcrumbs variant={sample.id} />
                                <ThemeToggle />
                            </div>
                            <div className="h-16 bg-background" />
                        </div>
                    </section>
                ))}
            </main>
        </ThemeProvider>
    );
}
