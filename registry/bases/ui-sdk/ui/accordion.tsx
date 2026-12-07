import {
    accordionClassName,
    accordionContentClassName,
    accordionHeaderClassName,
    accordionIconClassName,
    accordionItemClassName,
    accordionPanelClassName,
    accordionTriggerClassName,
} from "@registry/styles/accordion";
import {
    Accordion as AccordionPrimitive,
    AccordionHeader,
    AccordionItem as AccordionItemPrimitive,
    AccordionPanel,
    AccordionTrigger as AccordionTriggerPrimitive,
} from "@ui-sdk/react/accordion";
import { ChevronDown } from "@untitledui/icons";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Styled<Props> = Omit<Props, "className" | "children"> & {
    className?: string;
    children?: ReactNode;
};

function Accordion({ className, ...props }: Styled<ComponentProps<typeof AccordionPrimitive>>) {
    return <AccordionPrimitive className={cn(accordionClassName, className)} {...props} />;
}

function AccordionItem({
    className,
    ...props
}: Styled<ComponentProps<typeof AccordionItemPrimitive>>) {
    return <AccordionItemPrimitive className={cn(accordionItemClassName, className)} {...props} />;
}

function AccordionTrigger({
    className,
    children,
    ...props
}: Styled<ComponentProps<typeof AccordionTriggerPrimitive>>) {
    return (
        <AccordionHeader className={accordionHeaderClassName}>
            <AccordionTriggerPrimitive
                className={cn(accordionTriggerClassName, className)}
                {...props}
            >
                {children}
                <ChevronDown aria-hidden="true" className={accordionIconClassName} />
            </AccordionTriggerPrimitive>
        </AccordionHeader>
    );
}

function AccordionContent({
    className,
    children,
    ...props
}: Styled<ComponentProps<typeof AccordionPanel>>) {
    return (
        <AccordionPanel className={accordionPanelClassName} {...props}>
            <div className={cn(accordionContentClassName, className)}>{children}</div>
        </AccordionPanel>
    );
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };
