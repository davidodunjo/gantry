import { AlertCircle, CheckCircle, ChevronRight, Loading02 } from "@untitledui/icons";
import { type ComponentProps, type ReactNode, useId, useState } from "react";
import { cn } from "@/lib/utils";
import {
    traceChevronClassName,
    traceClassName,
    traceDetailBodyClassName,
    traceDetailClassName,
    traceMarkClassName,
    traceMarkStatusClassNames,
    traceMetaClassName,
    traceStatusNames,
    traceStepClassName,
    traceTitleClassName,
    traceTriggerClassName,
} from "./trace";

type TraceStatus = (typeof traceStatusNames)[number];

// Trace has no behaviour to swap (a button, a region and some state), so both bases share it.
function Trace({ className, ...props }: ComponentProps<"ol">) {
    return <ol data-slot="trace" className={cn(traceClassName, className)} {...props} />;
}

function TraceMark({ status }: { status: TraceStatus }) {
    const Icon = { running: Loading02, done: CheckCircle, error: AlertCircle, pending: null }[
        status
    ];

    return (
        <span
            data-slot="trace-mark"
            aria-hidden
            className={cn(traceMarkClassName, traceMarkStatusClassNames[status])}
        >
            {Icon ? <Icon /> : <span />}
        </span>
    );
}

type TraceStepProps = Omit<ComponentProps<"li">, "title"> & {
    status?: TraceStatus;
    title: ReactNode;
    // How long it took, such as "1.2s".
    duration?: string;
    // The detail panel: a request, a result or a log. Without it the step is a plain row.
    children?: ReactNode;
    defaultOpen?: boolean;
};

function TraceStep({
    className,
    status = "done",
    title,
    duration,
    children,
    defaultOpen = false,
    ...props
}: TraceStepProps) {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    const detailId = useId();
    const hasDetail = children !== undefined && children !== null && children !== false;
    const statusLabel = { pending: "Waiting", running: "Running", done: "Done", error: "Failed" }[
        status
    ];
    const Row = hasDetail ? "button" : "div";

    return (
        <li
            data-slot="trace-step"
            data-status={status}
            className={cn(traceStepClassName, className)}
            {...props}
        >
            <Row
                className={traceTriggerClassName}
                {...(hasDetail
                    ? {
                          type: "button" as const,
                          "aria-expanded": isOpen,
                          "aria-controls": detailId,
                          onClick: () => setIsOpen((open) => !open),
                      }
                    : {})}
            >
                <TraceMark status={status} />
                <span className={traceTitleClassName}>{title}</span>
                <span className="sr-only">{statusLabel}</span>
                {duration && <span className={traceMetaClassName}>{duration}</span>}
                {hasDetail && <ChevronRight data-chevron className={traceChevronClassName} />}
            </Row>
            {hasDetail && (
                <div
                    id={detailId}
                    data-slot="trace-detail"
                    data-open={isOpen || undefined}
                    inert={!isOpen}
                    className={traceDetailClassName}
                >
                    <div>
                        <div className={traceDetailBodyClassName}>{children}</div>
                    </div>
                </div>
            )}
        </li>
    );
}

export { Trace, TraceStep };
