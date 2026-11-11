import { createFileRoute } from "@tanstack/react-router";
import { AlertCircle, CheckCircle, Clock, SearchMd } from "@untitledui/icons";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Spinner } from "@/components/ui/spinner";
import {
    Trace,
    TraceCollapsible,
    TraceCollapsibleContent,
    TraceCollapsibleTrigger,
    TraceDescription,
    TraceIcon,
    TraceLine,
    TraceTitle,
} from "@/components/ui/trace";

const statusOptions = ["running", "done", "error", "pending"] as const;

const lastStepByStatus = {
    running: { icon: "Spinner", title: "Writing the spec", description: "" },
    done: { icon: "CheckCircle", title: "Wrote the spec", description: "2.1s" },
    error: { icon: "AlertCircle", title: "Could not write the spec", description: "0.3s" },
    pending: { icon: "Clock", title: "Write the spec", description: "" },
} as const;

const iconByName = {
    Spinner: <Spinner />,
    CheckCircle: <CheckCircle />,
    AlertCircle: <AlertCircle />,
    Clock: <Clock />,
} as const;

export const Route = createFileRoute("/_docs/components/trace")({ component: TracePage });

function TracePage() {
    const [status, setStatus] = useState<(typeof statusOptions)[number]>("running");
    const lastStep = lastStepByStatus[status];
    const statusProp = status === "done" ? "" : ` status="${status}"`;
    const descriptionCode = lastStep.description
        ? `<TraceDescription>${lastStep.description}</TraceDescription>`
        : "";

    return (
        <ComponentPage name="Trace" description="Lists the steps an agent took, one line each.">
            <ComponentPlayground
                tall
                stageKey="trace"
                code={`<Trace className="w-80 max-w-full"><TraceLine><TraceIcon><CheckCircle /></TraceIcon><TraceTitle>Read handover.md</TraceTitle><TraceDescription>0.4s</TraceDescription></TraceLine><TraceCollapsible><TraceCollapsibleTrigger><TraceLine><TraceIcon><SearchMd /></TraceIcon><TraceTitle>Searched 12 files</TraceTitle><TraceDescription>1.2s</TraceDescription></TraceLine></TraceCollapsibleTrigger><TraceCollapsibleContent>Found Button, Card and Dialog in src/components/ui.</TraceCollapsibleContent></TraceCollapsible><TraceLine${statusProp}><TraceIcon><${lastStep.icon} /></TraceIcon><TraceTitle>${lastStep.title}</TraceTitle>${descriptionCode}</TraceLine></Trace>`}
                controls={
                    <PlaygroundControl
                        label="Last step"
                        options={statusOptions}
                        value={status}
                        onChange={setStatus}
                    />
                }
            >
                <Trace className="w-80 max-w-full">
                    <TraceLine>
                        <TraceIcon>
                            <CheckCircle />
                        </TraceIcon>
                        <TraceTitle>Read handover.md</TraceTitle>
                        <TraceDescription>0.4s</TraceDescription>
                    </TraceLine>
                    <TraceCollapsible>
                        <TraceCollapsibleTrigger>
                            <TraceLine>
                                <TraceIcon>
                                    <SearchMd />
                                </TraceIcon>
                                <TraceTitle>Searched 12 files</TraceTitle>
                                <TraceDescription>1.2s</TraceDescription>
                            </TraceLine>
                        </TraceCollapsibleTrigger>
                        <TraceCollapsibleContent>
                            Found Button, Card and Dialog in src/components/ui.
                        </TraceCollapsibleContent>
                    </TraceCollapsible>
                    <TraceLine status={status === "done" ? undefined : status}>
                        <TraceIcon>{iconByName[lastStep.icon]}</TraceIcon>
                        <TraceTitle>{lastStep.title}</TraceTitle>
                        {lastStep.description && (
                            <TraceDescription>{lastStep.description}</TraceDescription>
                        )}
                    </TraceLine>
                </Trace>
            </ComponentPlayground>
        </ComponentPage>
    );
}
