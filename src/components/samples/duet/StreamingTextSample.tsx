import { Button } from "@registry/bases/ui-sdk/ui/button";
import { useEffect, useState } from "react";
import SampleSection from "@/components/samples/duet/SampleSection";

const chunks = [
    "Gantry gives shadcn's components ",
    "Untitled UI's exact look, ",
    "with tighter spacing, ",
    "and agents that can build with it, ",
    "generate it and drive it.",
] as const;

// Streamed text arrives chunk by chunk, each one fading in instead of popping.
function StreamingTextSample() {
    const [visibleChunkCount, setVisibleChunkCount] = useState(0);
    const isDone = visibleChunkCount >= chunks.length;

    useEffect(() => {
        if (isDone) return;

        const timer = setTimeout(() => setVisibleChunkCount((count) => count + 1), 350);

        return () => clearTimeout(timer);
    }, [isDone, visibleChunkCount]);

    return (
        <SampleSection
            title="14 · Streaming text fades in"
            bet="Each streamed chunk fades in over 400ms, so new words arrive softly. Replay to watch it again."
        >
            <div className="flex w-full max-w-sm flex-col items-start gap-3">
                <p className="min-h-12 text-[15px] leading-[1.4] text-foreground/90">
                    {chunks.slice(0, visibleChunkCount).map((chunk) => (
                        <span key={chunk} className="animate-fade-in motion-reduce:animate-none">
                            {chunk}
                        </span>
                    ))}
                </p>
                <Button
                    variant="outline"
                    size="xs"
                    disabled={!isDone}
                    onClick={() => setVisibleChunkCount(0)}
                >
                    Replay
                </Button>
            </div>
        </SampleSection>
    );
}

export default StreamingTextSample;
