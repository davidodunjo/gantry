import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { MinusCircle, PlusCircle } from "@untitledui/icons";
import { cn } from "cn";
import { type HTMLMotionProps, motion, useReducedMotion } from "motion/react";

const panelTransition = { type: "spring", bounce: 0, duration: 0.35 } as const;
const iconTransition = { type: "spring", bounce: 0, duration: 0.3 } as const;
const instantTransition = { duration: 0 } as const;

function Accordion({
    className,
    size = "default",
    ...props
}: AccordionPrimitive.Root.Props & { size?: "default" | "md" | "lg" }) {
    return (
        <AccordionPrimitive.Root
            data-slot="accordion"
            data-size={size}
            className={cn("group/accordion flex w-full flex-col", className)}
            {...props}
        />
    );
}

function AccordionItem({ className, ...props }: AccordionPrimitive.Item.Props) {
    return (
        <AccordionPrimitive.Item
            data-slot="accordion-item"
            className={cn("not-last:border-b", className)}
            {...props}
        />
    );
}

function AccordionTrigger({ className, children, ...props }: AccordionPrimitive.Trigger.Props) {
    const shouldReduceMotion = useReducedMotion();
    const transition = shouldReduceMotion ? instantTransition : iconTransition;

    return (
        <AccordionPrimitive.Header className="flex">
            <AccordionPrimitive.Trigger
                data-slot="accordion-trigger"
                className={cn(
                    "group/accordion-trigger relative flex flex-1 cursor-pointer items-start justify-between gap-4 rounded-md py-3 text-start text-sm font-medium text-foreground group-data-[size=lg]/accordion:py-5 group-data-[size=lg]/accordion:text-lg group-data-[size=md]/accordion:py-4 group-data-[size=md]/accordion:text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-disabled:pointer-events-none aria-disabled:opacity-50",
                    className,
                )}
                {...props}
                render={(triggerProps, state) => (
                    <button type="button" {...triggerProps}>
                        {triggerProps.children}
                        <span
                            data-slot="accordion-trigger-icon"
                            aria-hidden="true"
                            className="relative mt-px size-4 shrink-0 text-foreground/40 transition-colors duration-100 ease-linear group-hover/accordion-trigger:text-foreground/55 group-data-[size=lg]/accordion:size-6 group-data-[size=md]/accordion:size-5 [&_svg]:size-full"
                        >
                            <motion.span
                                className="absolute inset-0"
                                initial={false}
                                animate={{
                                    opacity: state.open ? 0 : 1,
                                    rotate: state.open ? 90 : 0,
                                }}
                                transition={transition}
                            >
                                <PlusCircle />
                            </motion.span>
                            <motion.span
                                className="absolute inset-0"
                                initial={false}
                                animate={{
                                    opacity: state.open ? 1 : 0,
                                    rotate: state.open ? 0 : -90,
                                }}
                                transition={transition}
                            >
                                <MinusCircle />
                            </motion.span>
                        </span>
                    </button>
                )}
            >
                {children}
            </AccordionPrimitive.Trigger>
        </AccordionPrimitive.Header>
    );
}

// Base UI hides a closed panel as soon as its CSS animations end, and it cannot see Motion's.
// Keeping the panel mounted and dropping `hidden` lets Motion finish, and `inert` keeps closed
// content out of the tab order.
function AccordionContent({ className, children, ...props }: AccordionPrimitive.Panel.Props) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <AccordionPrimitive.Panel
            data-slot="accordion-content"
            {...props}
            keepMounted
            render={({ hidden: _hidden, ...panelProps }, state) => (
                <motion.div
                    {...(panelProps as HTMLMotionProps<"div">)}
                    className="overflow-hidden"
                    inert={!state.open}
                    initial={false}
                    animate={
                        state.open ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }
                    }
                    transition={shouldReduceMotion ? instantTransition : panelTransition}
                />
            )}
        >
            <div
                className={cn(
                    "pe-8 pb-3 text-sm text-muted-foreground group-data-[size=lg]/accordion:pe-10 group-data-[size=lg]/accordion:pb-5 group-data-[size=lg]/accordion:text-base group-data-[size=md]/accordion:pb-4 group-data-[size=md]/accordion:text-base [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
                    className,
                )}
            >
                {children}
            </div>
        </AccordionPrimitive.Panel>
    );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
