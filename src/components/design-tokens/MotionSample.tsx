import { motion, type Transition } from "motion/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

type MotionSampleProps = {
    name: string;
    detail: string;
    usage: string;
    transition: Transition;
};

function MotionSample({ name, detail, usage, transition }: MotionSampleProps) {
    const [isMoved, setIsMoved] = useState(false);

    return (
        <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:gap-6">
            <div className="flex min-w-0 flex-col gap-0.5 sm:w-56 sm:shrink-0">
                <span className="text-sm font-medium text-foreground">{name}</span>
                <code className="font-mono text-xs text-foreground/80">{detail}</code>
                <span className="text-xs">{usage}</span>
            </div>

            <div className="flex flex-1 items-center gap-3">
                <div className="relative h-8 flex-1 rounded-full bg-accent">
                    <motion.span
                        className="absolute top-1 left-1 size-6 rounded-full bg-primary"
                        animate={{ left: isMoved ? "calc(100% - 1.75rem)" : "0.25rem" }}
                        transition={transition}
                    />
                </div>
                <Button
                    variant="outline"
                    size="xs"
                    aria-label={`Play ${name}`}
                    onClick={() => setIsMoved((wasMoved) => !wasMoved)}
                >
                    Play
                </Button>
            </div>
        </div>
    );
}

export default MotionSample;
