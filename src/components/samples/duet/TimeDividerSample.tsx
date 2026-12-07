import SampleSection from "@/components/samples/duet/SampleSection";

const relativeTimes = [
    "just now",
    "8 minutes ago",
    "3 hours ago",
    "yesterday",
    "2 weeks ago",
] as const;

// Time groups open with a centred muted label; hover times step up in sensible units.
function TimeDividerSample() {
    return (
        <SampleSection
            title="11 · Time labels"
            bet="A feed opens each time group with a centred 12px label (Today 8:21 AM, Yesterday, Nov 3). Relative times step up in units: never 500 minutes ago."
        >
            <div className="flex w-full max-w-sm flex-col gap-4">
                <p className="text-center text-xs text-muted-foreground">Today 8:21 AM</p>
                <div className="self-end rounded-2xl bg-background px-3 py-2 text-sm text-foreground shadow-xs ring-1 ring-border">
                    Ship the Card component next.
                </div>
                <p className="text-center text-xs text-muted-foreground">Yesterday 6:29 PM</p>
                <div className="flex flex-wrap justify-center gap-1.5">
                    {relativeTimes.map((time) => (
                        <span
                            key={time}
                            className="rounded-md bg-background px-1.5 py-0.5 text-xs text-muted-foreground ring-1 ring-border"
                        >
                            {time}
                        </span>
                    ))}
                </div>
            </div>
        </SampleSection>
    );
}

export default TimeDividerSample;
