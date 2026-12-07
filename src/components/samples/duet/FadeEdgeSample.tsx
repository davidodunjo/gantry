import { Button } from "@registry/bases/ui-sdk/ui/button";
import { ArrowDown } from "@untitledui/icons";
import { useRef, useState } from "react";
import SampleSection from "@/components/samples/duet/SampleSection";

const lines = Array.from({ length: 14 }, (_, lineIndex) => ({
    id: `line-${lineIndex}`,
    text: `Message ${lineIndex + 1}: a line of conversation in a scrolling feed.`,
}));

// A feed fades into the page over its last 40px, and a round ↓ appears once you scroll up.
function FadeEdgeSample() {
    const listRef = useRef<HTMLDivElement>(null);
    const [isAwayFromBottom, setIsAwayFromBottom] = useState(false);

    function handleScroll() {
        const list = listRef.current;
        if (!list) return;

        setIsAwayFromBottom(list.scrollHeight - list.scrollTop - list.clientHeight > 8);
    }

    function handleJumpDown() {
        listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
    }

    return (
        <SampleSection
            title="13 · Fading edge and jump down"
            bet="Scroll up in the box: long feeds fade into the page over their last 40px instead of cutting off, and a round ↓ appears to jump back down."
        >
            <div className="relative w-full max-w-sm">
                <div
                    ref={listRef}
                    onScroll={handleScroll}
                    className="flex h-48 flex-col gap-2 overflow-y-auto rounded-xl bg-background [mask-image:linear-gradient(to_bottom,black_calc(100%-40px),transparent)] p-3 ring-1 ring-border"
                >
                    {lines.map((line) => (
                        <p key={line.id} className="text-sm text-secondary-foreground">
                            {line.text}
                        </p>
                    ))}
                </div>
                {isAwayFromBottom && (
                    <Button
                        variant="outline"
                        size="icon-xs"
                        aria-label="Jump to latest"
                        onClick={handleJumpDown}
                        className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full"
                    >
                        <ArrowDown />
                    </Button>
                )}
            </div>
        </SampleSection>
    );
}

export default FadeEdgeSample;
