import { ChevronRight } from "@untitledui/icons";
import { useState } from "react";
import SampleSection from "@/components/samples/duet/SampleSection";
import { cn } from "@/lib/utils";

const steps = [
    { id: "run", verb: "Ran", detail: "bun run check" },
    { id: "read", verb: "Read", detail: "registry/styles/select.ts" },
    { id: "edit", verb: "Edited", detail: "select.ts +8 −1" },
] as const;

// What an agent did, folded into one muted line that opens to each step.
function ActivityRowSample() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <SampleSection
            title="12 · Activity row"
            bet="An agent's steps fold into one muted line, verb then detail, that opens to each step. The verb pulses while a step runs."
        >
            <div className="flex w-full max-w-sm flex-col gap-1.5">
                <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setIsOpen(!isOpen)}
                    className="group flex cursor-pointer items-center gap-1 self-start text-sm text-muted-foreground transition-colors duration-100 ease-linear hover:text-foreground"
                >
                    Ran 1 command, read 1 file and edited select.ts
                    <span className="text-xs text-foreground">+8</span>
                    <span className="text-xs text-destructive">−1</span>
                    <ChevronRight className="size-4 transition-[rotate] duration-150 ease-out group-aria-expanded:rotate-90" />
                </button>

                {isOpen && (
                    <ul className="flex flex-col gap-1 border-s ps-3">
                        {steps.map((step) => (
                            <li key={step.id} className="text-sm text-muted-foreground">
                                <span
                                    className={cn(
                                        "text-foreground",
                                        step.id === "edit" && "animate-pulse",
                                    )}
                                >
                                    {step.verb}
                                </span>{" "}
                                <span className="font-mono text-[13px]">{step.detail}</span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </SampleSection>
    );
}

export default ActivityRowSample;
