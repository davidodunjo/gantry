import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ProgressExamples from "@/components/component-examples/ProgressExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress";

const valueOptions = ["0", "25", "50", "75", "100"] as const;
const displayOptions = ["label", "floating", "bar"] as const;

export const Route = createFileRoute("/_docs/components/progress")({ component: ProgressPage });

function ProgressPage() {
    const [value, setValue] = useState<(typeof valueOptions)[number]>("50");
    const [display, setDisplay] = useState<(typeof displayOptions)[number]>("label");
    const numericValue = Number(value);
    const code = {
        label: `<Progress value={${value}} className="w-64 max-w-full"><ProgressLabel>Uploading</ProgressLabel><ProgressValue /></Progress>`,
        floating: `<Progress value={${value}} aria-label="Uploading" className="w-64 max-w-full"><ProgressValue floating="top" /></Progress>`,
        bar: `<Progress value={${value}} aria-label="Uploading" className="w-64 max-w-full" />`,
    }[display];
    const stage = {
        label: (
            <Progress value={numericValue} className="w-64 max-w-full">
                <ProgressLabel>Uploading</ProgressLabel>
                <ProgressValue />
            </Progress>
        ),
        floating: (
            <Progress value={numericValue} aria-label="Uploading" className="w-64 max-w-full">
                <ProgressValue floating="top" />
            </Progress>
        ),
        bar: <Progress value={numericValue} aria-label="Uploading" className="w-64 max-w-full" />,
    }[display];

    return (
        <ComponentPage
            examples={<ProgressExamples />}
            name="Progress"
            description="Shows how much of a task is complete."
        >
            <ComponentPlayground
                code={code}
                stageKey={display}
                controls={
                    <>
                        <PlaygroundControl
                            label="Value"
                            options={valueOptions}
                            value={value}
                            onChange={setValue}
                        />
                        <PlaygroundControl
                            label="Display"
                            options={displayOptions}
                            value={display}
                            onChange={setDisplay}
                        />
                    </>
                }
            >
                {stage}
            </ComponentPlayground>
        </ComponentPage>
    );
}
