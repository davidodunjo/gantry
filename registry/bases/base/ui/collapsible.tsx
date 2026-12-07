import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible";
import { collapsiblePanelClassName } from "@registry/styles/collapsible";
import { cn } from "@/lib/utils";

function Collapsible(props: CollapsiblePrimitive.Root.Props) {
    return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />;
}

function CollapsibleTrigger(props: CollapsiblePrimitive.Trigger.Props) {
    return <CollapsiblePrimitive.Trigger data-slot="collapsible-trigger" {...props} />;
}

type CollapsibleContentProps = Omit<CollapsiblePrimitive.Panel.Props, "className"> & {
    className?: string;
};

function CollapsibleContent({ className, ...props }: CollapsibleContentProps) {
    return (
        <CollapsiblePrimitive.Panel
            data-slot="collapsible-content"
            className={cn(collapsiblePanelClassName, className)}
            {...props}
        />
    );
}

export { Collapsible, CollapsibleContent, CollapsibleTrigger };
