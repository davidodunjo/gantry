import { File05, RefreshCcw01, XClose } from "@untitledui/icons";
import { useState } from "react";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Button } from "@/components/ui/button";
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress";

const uploadSteps = [12, 38, 64, 86, 100];

const onboardingSteps = ["Create workspace", "Invite team", "Connect billing", "Publish site"];

function ProgressExamples() {
    const [uploadStep, setUploadStep] = useState(1);
    const [completedSteps, setCompletedSteps] = useState(2);
    const uploadPercent = uploadSteps[uploadStep];

    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="File upload" className="p-4 sm:p-6">
                    <div className="flex w-full items-start gap-3 rounded-xl bg-background p-4 ring-1 ring-border ring-inset">
                        <File05 className="mt-0.5 size-5 shrink-0 text-foreground/40" />
                        <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-medium text-foreground">
                                        Annual-report.pdf
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        {uploadPercent === 100 ? "Complete" : "4.2 MB"}
                                    </p>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="icon-xs"
                                    aria-label="Advance upload"
                                    onClick={() =>
                                        setUploadStep((step) => (step + 1) % uploadSteps.length)
                                    }
                                >
                                    {uploadPercent === 100 ? <RefreshCcw01 /> : <XClose />}
                                </Button>
                            </div>
                            <Progress
                                value={uploadPercent}
                                aria-label="Upload progress"
                                className="mt-2 w-full"
                            />
                        </div>
                    </div>
                </ShowcaseTile>

                <ShowcaseTile label="Onboarding checklist" className="p-4 sm:p-6">
                    <div className="w-full">
                        <Progress
                            value={(completedSteps / onboardingSteps.length) * 100}
                            className="mb-3 w-full"
                        >
                            <ProgressLabel>Finish setting up</ProgressLabel>
                            <ProgressValue />
                        </Progress>
                        <ul className="grid gap-1">
                            {onboardingSteps.map((onboardingStep, stepIndex) => (
                                <li key={onboardingStep}>
                                    <button
                                        type="button"
                                        className="w-full cursor-pointer rounded-md px-2 py-1.5 text-start text-sm transition-colors duration-feedback ease-feedback hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                                        onClick={() => setCompletedSteps(stepIndex + 1)}
                                    >
                                        <span
                                            className={
                                                stepIndex < completedSteps
                                                    ? "text-muted-foreground line-through"
                                                    : "text-foreground/80"
                                            }
                                        >
                                            {onboardingStep}
                                        </span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default ProgressExamples;
