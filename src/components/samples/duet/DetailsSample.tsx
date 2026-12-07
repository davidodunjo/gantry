import { Button } from "@registry/bases/ui-sdk/ui/button";
import { Copy01, RefreshCw01, ThumbsUp, Trash01 } from "@untitledui/icons";
import SampleSection from "@/components/samples/duet/SampleSection";

const quietActions = [
    { id: "copy", label: "Copy", Icon: Copy01 },
    { id: "retry", label: "Retry", Icon: RefreshCw01 },
    { id: "like", label: "Good response", Icon: ThumbsUp },
] as const;

// Small things duet does: grey text selection, quiet 24px action buttons, one red for destruction.
function DetailsSample() {
    return (
        <SampleSection
            title="7 · Small details"
            bet="Select the sentence: the highlight is grey, not browser blue. Quiet 24px actions sit at 70% and darken on hover. One red for anything destructive."
        >
            <div className="flex max-w-sm flex-col gap-3">
                <p className="text-sm text-secondary-foreground selection:bg-foreground/18 selection:text-foreground">
                    Drag across this sentence to see Gantry's grey selection instead of the
                    browser's blue.
                </p>
                <div className="flex items-center gap-1">
                    {quietActions.map(({ id, label, Icon }) => (
                        <Button
                            key={id}
                            variant="ghost"
                            size="icon-xs"
                            aria-label={label}
                            className="size-6 [&_svg]:text-foreground/70 not-data-disabled:hover:[&_svg]:text-foreground"
                        >
                            <Icon className="size-4" />
                        </Button>
                    ))}
                    <Button
                        variant="ghost"
                        size="xs"
                        className="ms-auto text-destructive not-data-disabled:hover:text-destructive [&_svg]:text-destructive not-data-disabled:hover:[&_svg]:text-destructive"
                    >
                        <Trash01 data-icon="inline-start" />
                        Delete
                    </Button>
                </div>
            </div>
        </SampleSection>
    );
}

export default DetailsSample;
