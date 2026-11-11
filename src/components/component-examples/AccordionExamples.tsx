import { Receipt } from "@untitledui/icons";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

const frequentlyAskedQuestions = [
    {
        question: "Is there a free trial available?",
        answer: "Yes, you can try any plan free for 30 days. No card is needed to start.",
    },
    {
        question: "Can I change my plan later?",
        answer: "Of course. Changes apply from your next billing date.",
    },
    {
        question: "What is your cancellation policy?",
        answer: "Cancel any time from settings. You keep access until the period ends.",
    },
    {
        question: "How does billing work?",
        answer: "Plans are billed per workspace, not per seat, each month or year.",
    },
];

const invoiceLines = [
    { item: "Business plan", amount: "$79.00" },
    { item: "Extra storage", amount: "$12.00" },
    { item: "Tax", amount: "$9.10" },
];

function AccordionExamples() {
    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="FAQ section" className="p-5 sm:p-10">
                    <div className="w-full">
                        <p className="text-center text-3xl leading-tight tracking-[-0.02em] text-foreground">
                            Frequently asked questions
                        </p>
                        <p className="mt-2 text-center text-muted-foreground">
                            Everything you need to know about billing.
                        </p>

                        <Accordion
                            size="lg"
                            defaultValue={[frequentlyAskedQuestions[0].question]}
                            className="mt-8"
                        >
                            {frequentlyAskedQuestions.map((frequentlyAskedQuestion) => (
                                <AccordionItem
                                    key={frequentlyAskedQuestion.question}
                                    value={frequentlyAskedQuestion.question}
                                >
                                    <AccordionTrigger>
                                        {frequentlyAskedQuestion.question}
                                    </AccordionTrigger>
                                    <AccordionContent>
                                        {frequentlyAskedQuestion.answer}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>
                </ShowcaseTile>

                <ShowcaseTile label="Settings groups" className="p-4 sm:p-6">
                    <Accordion multiple defaultValue={["privacy"]}>
                        <AccordionItem value="privacy">
                            <AccordionTrigger>Privacy</AccordionTrigger>
                            <AccordionContent>
                                <div className="flex items-center justify-between gap-4">
                                    Show my profile to other workspaces.
                                    <Switch aria-label="Public profile" defaultChecked />
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="sessions">
                            <AccordionTrigger>Active sessions</AccordionTrigger>
                            <AccordionContent>
                                <div className="flex items-center justify-between gap-4">
                                    Signed in on 3 devices.
                                    <Button variant="outline" size="xs">
                                        Sign out all
                                    </Button>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="legacy" disabled>
                            <AccordionTrigger>Legacy API</AccordionTrigger>
                            <AccordionContent>No longer available.</AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </ShowcaseTile>

                <ShowcaseTile label="Order summary" className="p-4 sm:p-6">
                    <Accordion>
                        <AccordionItem value="invoice">
                            <AccordionTrigger>
                                <span className="flex items-center gap-2">
                                    <Receipt className="size-4 text-foreground/40" />
                                    Invoice INV-3066, $100.10
                                </span>
                            </AccordionTrigger>
                            <AccordionContent>
                                <ul className="grid gap-1.5">
                                    {invoiceLines.map((invoiceLine) => (
                                        <li
                                            key={invoiceLine.item}
                                            className="flex justify-between gap-3"
                                        >
                                            {invoiceLine.item}
                                            <span className="tabular-nums">
                                                {invoiceLine.amount}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default AccordionExamples;
