import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import {
    accordionClassName,
    accordionContentClassName,
    accordionHeaderClassName,
    accordionIconClassName,
    accordionItemClassName,
    accordionPanelClassName,
    accordionTriggerClassName,
} from "@registry/styles/accordion";
import { ChevronDown } from "@untitledui/icons";
import { cn } from "@/lib/utils";

type Styled<Props> = Omit<Props, "className"> & { className?: string };

function Accordion({ className, ...props }: Styled<AccordionPrimitive.Root.Props>) {
    return (
        <AccordionPrimitive.Root
            data-slot="accordion"
            className={cn(accordionClassName, className)}
            {...props}
        />
    );
}

function AccordionItem({ className, ...props }: Styled<AccordionPrimitive.Item.Props>) {
    return (
        <AccordionPrimitive.Item
            data-slot="accordion-item"
            className={cn(accordionItemClassName, className)}
            {...props}
        />
    );
}

function AccordionTrigger({
    className,
    children,
    ...props
}: Styled<AccordionPrimitive.Trigger.Props>) {
    return (
        <AccordionPrimitive.Header className={accordionHeaderClassName}>
            <AccordionPrimitive.Trigger
                data-slot="accordion-trigger"
                className={cn(accordionTriggerClassName, className)}
                {...props}
            >
                {children}
                <ChevronDown
                    aria-hidden="true"
                    data-slot="accordion-trigger-icon"
                    className={accordionIconClassName}
                />
            </AccordionPrimitive.Trigger>
        </AccordionPrimitive.Header>
    );
}

function AccordionContent({
    className,
    children,
    ...props
}: Styled<AccordionPrimitive.Panel.Props>) {
    return (
        <AccordionPrimitive.Panel
            data-slot="accordion-content"
            className={accordionPanelClassName}
            {...props}
        >
            <div className={cn(accordionContentClassName, className)}>{children}</div>
        </AccordionPrimitive.Panel>
    );
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };
