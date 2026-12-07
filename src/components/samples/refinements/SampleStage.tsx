import type { ReactNode } from "react";

type SampleStageProps = { controls?: ReactNode; status?: ReactNode; children: ReactNode };

// Inside a SampleSection: the switches on top, the sample, then a line saying what just happened.
function SampleStage({ controls, status, children }: SampleStageProps) {
    return (
        <div className="flex w-full flex-col items-center gap-5">
            {controls && (
                <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">{controls}</div>
            )}
            <div className="flex w-full flex-wrap items-start justify-center gap-4">{children}</div>
            {status !== undefined && (
                <p aria-live="polite" className="min-h-5 text-center text-sm text-muted-foreground">
                    {status}
                </p>
            )}
        </div>
    );
}

export default SampleStage;
