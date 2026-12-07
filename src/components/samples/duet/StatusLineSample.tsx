import { useEffect, useState } from "react";
import SampleSection from "@/components/samples/duet/SampleSection";

// A working line for anything agent-driven: a shimmering phrase and a quiet elapsed timer.
function StatusLineSample() {
    const [elapsedSeconds, setElapsedSeconds] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => setElapsedSeconds((seconds) => seconds + 1), 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <SampleSection
            title="8 · Working status line"
            bet="While an agent works: a phrase with a light sweeping across it and an elapsed timer in tabular figures. Greys only."
        >
            <div className="flex items-center gap-2">
                <span className="size-2 animate-pulse rounded-full bg-muted-foreground" />
                <span className="animate-text-shimmer bg-[linear-gradient(90deg,var(--muted-foreground)_35%,var(--foreground)_50%,var(--muted-foreground)_65%)] bg-size-[200%_100%] bg-clip-text text-sm text-transparent motion-reduce:animate-none">
                    Combobulating…
                </span>
                <span className="text-sm text-muted-foreground/70 tabular-nums">
                    {elapsedSeconds}s
                </span>
            </div>
        </SampleSection>
    );
}

export default StatusLineSample;
