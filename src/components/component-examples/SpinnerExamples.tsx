import { File05 } from "@untitledui/icons";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

function SpinnerExamples() {
    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Button" className="p-4 sm:p-6">
                    <Button disabled>
                        <Spinner data-icon="inline-start" className="text-current" />
                        Processing payment
                    </Button>
                </ShowcaseTile>

                <ShowcaseTile label="Page loading" className="p-8 sm:p-12">
                    <div className="grid justify-items-center gap-3">
                        <Spinner className="size-8" />
                        <p className="text-sm text-muted-foreground">Loading your workspace</p>
                    </div>
                </ShowcaseTile>

                <ShowcaseTile label="Inline row" className="p-4 sm:p-6">
                    <div className="flex w-full items-center gap-3 rounded-xl bg-background px-4 py-3 ring-1 ring-border ring-inset">
                        <File05 className="size-5 shrink-0 text-foreground/40" />
                        <p className="min-w-0 flex-1 truncate text-sm text-foreground/80">
                            Syncing Annual-report.pdf
                        </p>
                        <Spinner variant="line" />
                    </div>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default SpinnerExamples;
