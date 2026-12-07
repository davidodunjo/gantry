import { Button } from "@registry/bases/ui-sdk/ui/button";
import { Lightning01, Plus, Stars02 } from "@untitledui/icons";
import SampleSection from "@/components/samples/duet/SampleSection";

const groupButtonClassName = "h-7 rounded-full px-1.5 text-xs";

// Related small controls share one muted pill, like duet's composer footer.
function PillGroupSample() {
    return (
        <SampleSection
            title="1 · Pill control groups"
            bet="Small related controls share one muted pill instead of each having its own border. Fits toolbars, filters and composers."
        >
            <div className="flex w-full max-w-md items-center justify-between rounded-2xl bg-background p-2 shadow-xs ring-1 ring-border">
                <div className="flex items-center gap-0.5 rounded-2xl bg-muted px-1 py-0.5 ring-1 ring-border ring-inset">
                    <Button
                        variant="ghost"
                        size="xs"
                        className={groupButtonClassName}
                        aria-label="Add"
                    >
                        <Plus className="size-4" />
                    </Button>
                    <Button variant="ghost" size="xs" className={groupButtonClassName}>
                        <Stars02 className="size-4" />
                        Opus 5.5 <span className="text-muted-foreground">Medium</span>
                    </Button>
                </div>
                <div className="flex items-center gap-0.5 rounded-2xl bg-muted px-1 py-0.5 ring-1 ring-border ring-inset">
                    <Button variant="ghost" size="xs" className={groupButtonClassName}>
                        <Lightning01 className="size-4" />
                        Auto
                    </Button>
                </div>
            </div>
        </SampleSection>
    );
}

export default PillGroupSample;
