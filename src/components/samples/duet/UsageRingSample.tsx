import SampleSection from "@/components/samples/duet/SampleSection";
import { cn } from "@/lib/utils";

const usages = [40, 80, 95] as const;
const ringRadius = 7;
const ringLength = 2 * Math.PI * ringRadius;

// Grey by default; amber from 75%, red from 90%. Never a decorative accent colour.
function usageColorClassName(percent: number) {
    if (percent >= 90) return "text-destructive";
    if (percent >= 75) return "text-warning";

    return "text-muted-foreground";
}

// Progress as a small ring and a bar on the input-grey track, coloured only when it matters.
function UsageRingSample() {
    return (
        <SampleSection
            title="9 · Usage ring and bars"
            bet="Progress is grey on an input-grey track. It turns amber at 75% and red at 90%, and nowhere else does colour appear."
        >
            {usages.map((percent) => (
                <div key={percent} className="flex w-36 flex-col items-center gap-3">
                    <svg
                        viewBox="0 0 18 18"
                        className={cn("size-6 -rotate-90", usageColorClassName(percent))}
                        aria-label={`${percent}% used`}
                    >
                        <circle
                            cx="9"
                            cy="9"
                            r={ringRadius}
                            fill="none"
                            strokeWidth="2"
                            className="stroke-input"
                        />
                        <circle
                            cx="9"
                            cy="9"
                            r={ringRadius}
                            fill="none"
                            strokeWidth="2"
                            strokeLinecap="round"
                            stroke="currentColor"
                            strokeDasharray={ringLength}
                            strokeDashoffset={ringLength * (1 - percent / 100)}
                        />
                    </svg>
                    <svg
                        viewBox="0 0 100 6"
                        preserveAspectRatio="none"
                        className={cn("h-1.5 w-full", usageColorClassName(percent))}
                        aria-hidden="true"
                    >
                        <rect width="100" height="6" rx="3" className="fill-input" />
                        <rect width={percent} height="6" rx="3" fill="currentColor" />
                    </svg>
                    <span className="text-xs text-muted-foreground tabular-nums">{percent}%</span>
                </div>
            ))}
        </SampleSection>
    );
}

export default UsageRingSample;
