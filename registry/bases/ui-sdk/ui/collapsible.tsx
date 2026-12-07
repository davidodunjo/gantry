import { collapsiblePanelClassName } from "@registry/styles/collapsible";
import {
    Collapsible as CollapsiblePrimitive,
    CollapsiblePanel,
    CollapsibleTrigger as CollapsibleTriggerPrimitive,
} from "@ui-sdk/react/collapsible";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

function Collapsible(props: ComponentProps<typeof CollapsiblePrimitive>) {
    return <CollapsiblePrimitive {...props} />;
}

function CollapsibleTrigger(props: ComponentProps<typeof CollapsibleTriggerPrimitive>) {
    return <CollapsibleTriggerPrimitive {...props} />;
}

type CollapsibleContentProps = Omit<ComponentProps<typeof CollapsiblePanel>, "className"> & {
    className?: string;
};

function CollapsibleContent({ className, ...props }: CollapsibleContentProps) {
    return <CollapsiblePanel className={cn(collapsiblePanelClassName, className)} {...props} />;
}

export { Collapsible, CollapsibleContent, CollapsibleTrigger };
