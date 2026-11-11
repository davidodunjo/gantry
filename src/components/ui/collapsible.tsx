import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible";
import { type HTMLMotionProps, motion, useReducedMotion } from "motion/react";

const panelTransition = { type: "spring", bounce: 0, duration: 0.35 } as const;
const instantTransition = { duration: 0 } as const;

function Collapsible({ ...props }: CollapsiblePrimitive.Root.Props) {
    return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />;
}

function CollapsibleTrigger({ ...props }: CollapsiblePrimitive.Trigger.Props) {
    return <CollapsiblePrimitive.Trigger data-slot="collapsible-trigger" {...props} />;
}

// Base UI hides a closed panel as soon as its CSS animations end, and it cannot see Motion's.
// Keeping the panel mounted and dropping `hidden` lets Motion finish, and `inert` keeps closed
// content out of the tab order.
function CollapsibleContent({ ...props }: CollapsiblePrimitive.Panel.Props) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <CollapsiblePrimitive.Panel
            data-slot="collapsible-content"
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
        />
    );
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent };
