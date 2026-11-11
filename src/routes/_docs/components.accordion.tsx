import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import AccordionExamples from "@/components/component-examples/AccordionExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

const sizeOptions = ["default", "md", "lg"] as const;
const typeOptions = ["single", "multiple"] as const;

const questions = [
    {
        value: "trial",
        question: "Is there a free trial?",
        answer: "Yes, every plan is free for 30 days.",
    },
    {
        value: "plan",
        question: "Can I change my plan?",
        answer: "Yes. Changes apply from your next billing date.",
    },
    {
        value: "cancel",
        question: "How do I cancel?",
        answer: "Cancel any time from settings.",
    },
] as const;

const itemsCode = questions
    .map(
        ({ value, question, answer }) =>
            `<AccordionItem value="${value}"><AccordionTrigger>${question}</AccordionTrigger><AccordionContent>${answer}</AccordionContent></AccordionItem>`,
    )
    .join("");

export const Route = createFileRoute("/_docs/components/accordion")({ component: AccordionPage });

function AccordionPage() {
    const [size, setSize] = useState<(typeof sizeOptions)[number]>("default");
    const [type, setType] = useState<(typeof typeOptions)[number]>("single");
    const sizeProp = size === "default" ? "" : ` size="${size}"`;
    const multipleProp = type === "multiple" ? " multiple" : "";

    return (
        <ComponentPage
            name="Accordion"
            description="Stacks headings that reveal their content."
            examples={<AccordionExamples />}
        >
            <ComponentPlayground
                tall
                code={`<Accordion${sizeProp}${multipleProp} defaultValue={["trial"]} className="w-96 max-w-full">${itemsCode}</Accordion>`}
                controls={
                    <>
                        <PlaygroundControl
                            label="Size"
                            options={sizeOptions}
                            value={size}
                            onChange={setSize}
                        />
                        <PlaygroundControl
                            label="Type"
                            options={typeOptions}
                            value={type}
                            onChange={setType}
                        />
                    </>
                }
            >
                <Accordion
                    size={size}
                    multiple={type === "multiple"}
                    defaultValue={["trial"]}
                    className="w-96 max-w-full"
                >
                    {questions.map(({ value, question, answer }) => (
                        <AccordionItem key={value} value={value}>
                            <AccordionTrigger>{question}</AccordionTrigger>
                            <AccordionContent>{answer}</AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </ComponentPlayground>
        </ComponentPage>
    );
}
