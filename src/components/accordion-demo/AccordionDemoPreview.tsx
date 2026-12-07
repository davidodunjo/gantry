import * as BaseAccordion from "@registry/bases/base/ui/accordion";
import * as UiSdkAccordion from "@registry/bases/ui-sdk/ui/accordion";
import type { ComponentBase } from "@/configs/componentBases";
import type { disabledDemoStates } from "@/configs/demoOptions";

export const accordionDemoSelections = ["single", "multiple"] as const;

type AccordionDemoPreviewProps = {
    base: ComponentBase;
    selection: (typeof accordionDemoSelections)[number];
    state: (typeof disabledDemoStates)[number];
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

function AccordionDemoPreview({ base, selection, state }: AccordionDemoPreviewProps) {
    const { Accordion, AccordionContent, AccordionItem, AccordionTrigger } =
        base === "base" ? BaseAccordion : UiSdkAccordion;

    return (
        <Accordion
            multiple={selection === "multiple"}
            defaultValue={["shipping"]}
            disabled={state === "disabled"}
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
