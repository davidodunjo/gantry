import * as BaseTrace from "@registry/bases/base/ui/trace";
import * as UiSdkTrace from "@registry/bases/ui-sdk/ui/trace";
import type { ComponentBase } from "@/configs/componentBases";

export const traceDemoRuns = ["finished", "running", "failed"] as const;

type TraceDemoPreviewProps = {
    base: ComponentBase;
    run: (typeof traceDemoRuns)[number];
};

const reminderStatuses = { finished: "done", running: "running", failed: "error" } as const;

function TraceDemoPreview({ base, run }: TraceDemoPreviewProps) {
    const { Trace, TraceStep } = base === "base" ? BaseTrace : UiSdkTrace;

    return (
        <Trace className="w-96 max-w-full">
            <TraceStep title="Read the request" duration="0.2s" />
            <TraceStep title="Searched invoices" duration="0.8s" defaultOpen>
                {"query: status = overdue\nresults: 2\n  4021  $1,280\n  4033  $460"}
            </TraceStep>
            <TraceStep
                title="Sent reminder emails"
                duration={run === "running" ? undefined : "1.4s"}
                status={reminderStatuses[run]}
            >
                {run === "failed"
                    ? "smtp: 550 mailbox unavailable\nretried 2 times"
                    : "to: ap@acme.co, finance@nova.io"}
            </TraceStep>
            <TraceStep
                title="Logged the result"
                status={run === "finished" ? "done" : "pending"}
                duration={run === "finished" ? "0.1s" : undefined}
            />
        </Trace>
    );
}

export default TraceDemoPreview;
