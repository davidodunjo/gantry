import {
    Accordion as BaseAccordion,
    AccordionContent as BaseAccordionContent,
    AccordionItem as BaseAccordionItem,
    AccordionTrigger as BaseAccordionTrigger,
} from "@registry/bases/base/ui/accordion";
import {
    Accordion as UiSdkAccordion,
    AccordionContent as UiSdkAccordionContent,
    AccordionItem as UiSdkAccordionItem,
    AccordionTrigger as UiSdkAccordionTrigger,
} from "@registry/bases/ui-sdk/ui/accordion";
import type { ComponentBase } from "@/configs/componentBases";

export const accordionDemoSelections = ["single", "multiple"] as const;

type AccordionDemoPreviewProps = {
    base: ComponentBase;
    selection: (typeof accordionDemoSelections)[number];
    disabled: boolean;
};

const items = [
    {
        value: "shipping",
        question: "What are your shipping options?",
        answer: "Standard (5 to 7 days), express (2 to 3 days) and overnight. Orders over $50 ship free.",
    },
    {
        value: "returns",
        question: "What is your return policy?",
        answer: "Return any unused item in its original packaging within 30 days for a full refund.",
    },
    {
        value: "support",
        question: "How can I reach support?",
        answer: "Write to us by email or chat. We answer within 24 hours on business days.",
    },
] as const;

function AccordionDemoPreview({ base, selection, disabled }: AccordionDemoPreviewProps) {
    const isBase = base === "base";
    const Accordion = isBase ? BaseAccordion : UiSdkAccordion;
    const AccordionItem = isBase ? BaseAccordionItem : UiSdkAccordionItem;
    const AccordionTrigger = isBase ? BaseAccordionTrigger : UiSdkAccordionTrigger;
    const AccordionContent = isBase ? BaseAccordionContent : UiSdkAccordionContent;

    return (
        <Accordion
            multiple={selection === "multiple"}
            defaultValue={["shipping"]}
            disabled={disabled}
            className="w-96 max-w-full"
        >
            {items.map(({ value, question, answer }) => (
                <AccordionItem key={value} value={value}>
                    <AccordionTrigger>{question}</AccordionTrigger>
                    <AccordionContent>{answer}</AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
    );
}

export default AccordionDemoPreview;
