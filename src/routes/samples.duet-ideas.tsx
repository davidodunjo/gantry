import { createFileRoute } from "@tanstack/react-router";
import ActivityRowSample from "@/components/samples/duet/ActivityRowSample";
import DetailsSample from "@/components/samples/duet/DetailsSample";
import FadeEdgeSample from "@/components/samples/duet/FadeEdgeSample";
import PillGroupSample from "@/components/samples/duet/PillGroupSample";
import PromptFieldSample from "@/components/samples/duet/PromptFieldSample";
import RaisedSelectionSample from "@/components/samples/duet/RaisedSelectionSample";
import SearchPaletteSample from "@/components/samples/duet/SearchPaletteSample";
import ShortcutTooltipSample from "@/components/samples/duet/ShortcutTooltipSample";
import StatusLineSample from "@/components/samples/duet/StatusLineSample";
import StreamingTextSample from "@/components/samples/duet/StreamingTextSample";
import TimeDividerSample from "@/components/samples/duet/TimeDividerSample";
import TwoLineRowsSample from "@/components/samples/duet/TwoLineRowsSample";
import UsageRingSample from "@/components/samples/duet/UsageRingSample";
import ThemeToggle from "@/components/ThemeToggle";
import ThemeProvider from "@/contexts/theme-context/ThemeProvider";

export const Route = createFileRoute("/samples/duet-ideas")({ component: DuetIdeasSamples });

// Ideas taken from davidodunjo/duet, one sample each, for David to keep or drop.
function DuetIdeasSamples() {
    return (
        <ThemeProvider>
            <main className="mx-auto flex max-w-3xl flex-col gap-10 px-4 py-10">
                <header className="flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-1">
                        <h1 className="text-2xl font-medium tracking-tight text-foreground">
                            Ideas from duet
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Seven patterns to keep or drop. Each is a sample, not a component yet.
                        </p>
                    </div>
                    <ThemeToggle />
                </header>

                <PillGroupSample />
                <RaisedSelectionSample />
                <ShortcutTooltipSample />
                <SearchPaletteSample />
                <TwoLineRowsSample />
                <DetailsSample />

                <header className="flex flex-col gap-1 border-t pt-10">
                    <h2 className="text-xl font-medium tracking-tight text-foreground">
                        More from duet
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        Seven more, mostly for agent and AI apps, which Gantry is built for.
                    </p>
                </header>

                <StatusLineSample />
                <UsageRingSample />
                <PromptFieldSample />
                <TimeDividerSample />
                <ActivityRowSample />
                <FadeEdgeSample />
                <StreamingTextSample />
            </main>
        </ThemeProvider>
    );
}
