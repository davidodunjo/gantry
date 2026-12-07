import { createFileRoute } from "@tanstack/react-router";
import CardTargetSample from "@/components/samples/refinements/CardTargetSample";
import ComboboxChipsSample from "@/components/samples/refinements/ComboboxChipsSample";
import CommandRecentsSample from "@/components/samples/refinements/CommandRecentsSample";
import DialogSheetSample from "@/components/samples/refinements/DialogSheetSample";
import MenuAimSample from "@/components/samples/refinements/MenuAimSample";
import MenubarHoverSample from "@/components/samples/refinements/MenubarHoverSample";
import SheetFlingSample from "@/components/samples/refinements/SheetFlingSample";
import ToastStackSample from "@/components/samples/refinements/ToastStackSample";
import TooltipHandoffSample from "@/components/samples/refinements/TooltipHandoffSample";
import ThemeToggle from "@/components/ThemeToggle";
import ThemeProvider from "@/contexts/theme-context/ThemeProvider";

export const Route = createFileRoute("/samples/refinements")({ component: RefinementSamples });

// Nine interaction refinements for the ported components, one sample each, for David to pick from.
function RefinementSamples() {
    return (
        <ThemeProvider>
            <main className="mx-auto flex max-w-3xl flex-col gap-10 px-4 py-10">
                <header className="flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-1">
                        <h1 className="text-2xl font-medium tracking-tight text-foreground">
                            Refinements
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Nine places where a clunky default becomes a natural one. Each switch
                            compares the refinement with the plain behaviour.
                        </p>
                    </div>
                    <ThemeToggle />
                </header>

                <MenuAimSample />
                <TooltipHandoffSample />
                <DialogSheetSample />
                <SheetFlingSample />
                <ToastStackSample />
                <CommandRecentsSample />
                <MenubarHoverSample />
                <ComboboxChipsSample />
                <CardTargetSample />
            </main>
        </ThemeProvider>
    );
}
