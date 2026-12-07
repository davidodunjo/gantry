import { createFileRoute } from "@tanstack/react-router";
import DensityColumn from "@/components/samples/density/DensityColumn";
import {
    currentDensity,
    softDensity,
    tightDensity,
} from "@/components/samples/density/densityStyles";
import ThemeToggle from "@/components/ThemeToggle";
import ThemeProvider from "@/contexts/theme-context/ThemeProvider";

const samples = [
    {
        id: "current",
        title: "A · Current",
        bet: "Untitled's measurements as built.",
        styles: currentDensity,
    },
    {
        id: "tight",
        title: "B · Tight",
        bet: "Every popup shares the menu's p-1 and 32px rows.",
        styles: tightDensity,
    },
    {
        id: "soft",
        title: "C · Soft",
        bet: "Tight spacing on rounder surfaces, choices in a raised inset well.",
        styles: softDensity,
    },
] as const;

export const Route = createFileRoute("/samples/density")({ component: DensitySamples });

// Batch 1's popups at three densities, drawn open side by side. Kept after David picks one.
function DensitySamples() {
    return (
        <ThemeProvider>
            <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10">
                <header className="flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-1">
                        <h1 className="text-2xl font-medium tracking-tight text-foreground">
                            Density
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Menu, select, popover, dialog and tooltip.
                        </p>
                    </div>
                    <ThemeToggle />
                </header>

                <div className="grid gap-10 md:grid-cols-3">
                    {samples.map((sample) => (
                        <section key={sample.id} className="flex min-w-0 flex-col gap-4">
                            <div className="flex flex-col gap-0.5">
                                <h2 className="text-sm font-medium text-foreground">
                                    {sample.title}
                                </h2>
                                <p className="text-sm text-muted-foreground">{sample.bet}</p>
                            </div>
                            <DensityColumn styles={sample.styles} />
                        </section>
                    ))}
                </div>
            </main>
        </ThemeProvider>
    );
}
