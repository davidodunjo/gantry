import { ChevronRight } from "@untitledui/icons";
import { cn } from "cn";
import { motion, useReducedMotion } from "motion/react";
import type { ComponentProps } from "react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

const chevronTransition = { type: "spring", bounce: 0, duration: 0.3 } as const;

function Trace({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="trace"
            className={cn(
                "flex w-full min-w-0 flex-col gap-2 *:has-[>[data-slot=trace-line]]:flex *:has-[>[data-slot=trace-line]]:w-fit *:has-[>[data-slot=trace-line]]:max-w-full *:has-[>[data-slot=trace-line]]:min-w-0 *:has-[>[data-slot=trace-line]]:rounded-md *:has-[>[data-slot=trace-line]]:text-start *:has-[>[data-slot=trace-line]]:focus-visible:outline-2 *:has-[>[data-slot=trace-line]]:focus-visible:outline-offset-2 *:has-[>[data-slot=trace-line]]:focus-visible:outline-ring",
                className,
            )}
            {...props}
        />
    );
}

function TraceLine({
    className,
    status,
    ...props
}: ComponentProps<"span"> & { status?: "running" | "error" | "pending" }) {
    return (
        <span
            data-slot="trace-line"
            data-status={status}
            className={cn(
                "flex w-fit max-w-full min-w-0 items-center gap-2 text-sm leading-5 font-medium text-muted-foreground transition-colors duration-100 ease-linear in-[a,button]:cursor-pointer in-[a:hover,button:hover]:text-foreground data-[status=error]:text-destructive data-[status=error]:in-[a:hover,button:hover]:text-destructive data-[status=pending]:opacity-50 data-[status=running]:*:data-[slot=trace-title]:shimmer",
                className,
            )}
            {...props}
        />
    );
}

function TraceIcon({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="trace-icon"
            aria-hidden="true"
            className={cn(
                "flex size-4 shrink-0 items-center justify-center text-foreground/40 in-data-[status=error]:text-destructive *:data-[slot=spinner]:size-4 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [[data-slot=trace-title]~&]:-ms-1",
                className,
            )}
            {...props}
        />
    );
}

function TraceTitle({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="trace-title"
            className={cn("min-w-0 truncate motion-reduce:shimmer-none", className)}
            {...props}
        />
    );
}

function TraceDescription({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="trace-description"
            className={cn(
                "shrink-0 font-normal text-foreground/40 tabular-nums in-data-[status=error]:text-destructive/70",
                className,
            )}
            {...props}
        />
    );
}

function TraceCollapsible({
    className,
    ...props
}: Omit<ComponentProps<typeof Collapsible>, "open"> &
    (
        | { open?: undefined }
        | {
              open: boolean;
              onOpenChange: NonNullable<ComponentProps<typeof Collapsible>["onOpenChange"]>;
          }
    )) {
    return (
        <Collapsible
            data-slot="trace-collapsible"
            className={cn("flex w-full min-w-0 flex-col", className)}
            {...props}
        />
    );
}

function TraceCollapsibleTrigger({
    className,
    children,
    ...props
}: ComponentProps<typeof CollapsibleTrigger>) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <CollapsibleTrigger
            data-slot="trace-collapsible-trigger"
            className={cn(
                "group/trace-collapsible-trigger flex w-fit max-w-full min-w-0 cursor-pointer items-center gap-1 rounded-md text-start text-muted-foreground transition-colors duration-100 ease-linear hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring has-[[data-status=error]]:text-destructive",
                className,
            )}
            {...props}
            render={(triggerProps, state) => (
                <button type="button" {...triggerProps}>
                    {triggerProps.children}
                    <TraceIcon className="transition-colors duration-100 ease-linear group-hover/trace-collapsible-trigger:text-foreground/55 rtl:-scale-x-100">
                        <motion.span
                            className="flex"
                            initial={false}
                            animate={{ rotate: state.open ? 90 : 0 }}
                            transition={shouldReduceMotion ? { duration: 0 } : chevronTransition}
                        >
                            <ChevronRight />
                        </motion.span>
                    </TraceIcon>
                </button>
            )}
        >
            {children}
        </CollapsibleTrigger>
    );
}

function TraceCollapsibleContent({
    className,
    children,
    ...props
}: ComponentProps<typeof CollapsibleContent>) {
    return (
        <CollapsibleContent data-slot="trace-collapsible-content" {...props}>
            <div
                data-slot="trace-collapsible-content-inner"
                className={cn(
                    "ms-[7px] mt-2 mb-1 min-w-0 border-s border-border ps-4 pe-1 text-sm leading-relaxed wrap-break-word text-muted-foreground",
                    className,
                )}
            >
                {children}
            </div>
        </CollapsibleContent>
    );
}

export {
    Trace,
    TraceLine,
    TraceIcon,
    TraceTitle,
    TraceDescription,
    TraceCollapsible,
    TraceCollapsibleTrigger,
    TraceCollapsibleContent,
};
