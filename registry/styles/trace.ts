// Trace's look: the steps an agent took, as a quiet list on a hairline rail. Each step is a 20px
// status mark (spinner while running, check when done, red alert on error, a hollow dot while
// waiting), a 14px title, a muted duration on the end and, when it has detail, a chevron that
// opens a monospace panel. Untitled UI has no trace; this follows its notification and list rows.
export const traceStatusNames = ["pending", "running", "done", "error"] as const;

export const traceClassName = "flex w-full flex-col text-sm";

export const traceStepClassName =
    "group/step relative flex flex-col pb-1 last:pb-0 before:absolute before:start-2.5 before:top-7 before:-bottom-0 before:w-px before:bg-border last:before:hidden";

export const traceTriggerClassName =
    "flex min-h-7 w-full items-center gap-2 rounded-md px-1 py-0.5 text-start text-sm leading-5 outline-ring focus-visible:outline-2 focus-visible:outline-offset-2 [button]:cursor-pointer [button]:hover:bg-accent [&_[data-chevron]]:transition-transform [&_[data-chevron]]:duration-100 [&_[data-chevron]]:ease-linear aria-expanded:[&_[data-chevron]]:rotate-90";

export const traceMarkClassName =
    "flex size-5 shrink-0 items-center justify-center rounded-full bg-background text-icon [&_svg]:size-4 [&_svg]:stroke-[2.25px]";

export const traceMarkStatusClassNames = {
    pending:
        "[&>span]:size-2 [&>span]:rounded-full [&>span]:ring-1 [&>span]:ring-input [&>span]:ring-inset",
    running: "text-foreground [&_svg]:motion-safe:animate-spin",
    done: "text-secondary-foreground",
    error: "text-destructive",
} as const;

export const traceTitleClassName =
    "min-w-0 flex-1 truncate font-medium text-foreground group-data-[status=pending]/step:font-normal group-data-[status=pending]/step:text-muted-foreground";

export const traceMetaClassName = "shrink-0 text-xs leading-4.5 text-muted-foreground tabular-nums";

export const traceChevronClassName = "size-4 shrink-0 text-icon";

// Open and closed share one grid, so the panel eases its height without measuring it.
export const traceDetailClassName =
    "grid ps-8 transition-[grid-template-rows] duration-150 ease-out motion-reduce:transition-none grid-rows-[0fr] data-open:grid-rows-[1fr] [&>div]:min-h-0 [&>div]:overflow-hidden";

export const traceDetailBodyClassName =
    "mt-1 mb-1 rounded-lg bg-foreground/6 px-3 py-2 font-mono text-xs leading-5 text-secondary-foreground wrap-break-word whitespace-pre-wrap";
