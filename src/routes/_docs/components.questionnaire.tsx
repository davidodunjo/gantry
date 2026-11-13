import { createFileRoute } from "@tanstack/react-router";
import { type FormEvent, useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import {
    Questionnaire,
    QuestionnaireActions,
    QuestionnaireChoice,
    QuestionnaireChoiceDescription,
    QuestionnaireChoices,
    QuestionnaireDescription,
    QuestionnaireError,
    QuestionnaireItem,
    QuestionnaireNext,
    QuestionnairePrevious,
    QuestionnaireProgress,
    QuestionnaireSkip,
    QuestionnaireSubmit,
    QuestionnaireTitle,
} from "@/components/ui/questionnaire";
import { toast } from "@/components/ui/toast";

const shortcutOptions = ["letters", "numbers", "none"] as const;
const descriptionOptions = ["show", "hide"] as const;

const questionnaireItems = [
    {
        name: "plan",
        required: true,
        choices: [{ value: "starter" }, { value: "team" }, { value: "enterprise" }],
    },
    {
        name: "features",
        choices: [{ value: "analytics" }, { value: "sso" }, { value: "audit" }],
    },
] as const;

const plans = [
    { value: "starter", label: "Starter", description: "For one person getting going." },
    { value: "team", label: "Team", description: "Shared workspaces for up to 20." },
    { value: "enterprise", label: "Enterprise", description: "SSO, audit logs and support." },
] as const;

const features = [
    { value: "analytics", label: "Analytics" },
    { value: "sso", label: "Single sign-on" },
    { value: "audit", label: "Audit logs" },
] as const;

export const Route = createFileRoute("/_docs/components/questionnaire")({
    component: QuestionnairePage,
});

function QuestionnairePage() {
    const [shortcuts, setShortcuts] = useState<(typeof shortcutOptions)[number]>("letters");
    const [descriptions, setDescriptions] = useState<(typeof descriptionOptions)[number]>("show");
    const hasDescriptions = descriptions === "show";
    const shortcutsProp = shortcuts === "none" ? "" : ` shortcuts="${shortcuts}"`;
    const plansCode = plans
        .map(
            ({ value, label, description }) =>
                `<QuestionnaireChoice value="${value}">${hasDescriptions ? `${label}<QuestionnaireChoiceDescription>${description}</QuestionnaireChoiceDescription>` : label}</QuestionnaireChoice>`,
        )
        .join("");
    const featuresCode = features
        .map(
            ({ value, label }) =>
                `<QuestionnaireChoice value="${value}">${label}</QuestionnaireChoice>`,
        )
        .join("");

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const planLabel = plans.find((plan) => plan.value === formData.get("plan"))?.label;
        const addOnCount = formData.getAll("features").length;
        toast.add({
            title: "Answers saved",
            description: `${planLabel} plan, ${addOnCount} ${addOnCount === 1 ? "add-on" : "add-ons"}.`,
        });
    }

    return (
        <ComponentPage
            name="Questionnaire"
            description="Asks a series of questions, one at a time."
        >
            <ComponentPlayground
                code={`<Questionnaire items={questionnaireItems}${shortcutsProp} onSubmit={handleSubmit} className="w-96 max-w-full"><QuestionnaireProgress /><QuestionnaireItem name="plan" required><QuestionnaireTitle>Which plan fits your team?</QuestionnaireTitle>${hasDescriptions ? "<QuestionnaireDescription>You can change it later.</QuestionnaireDescription>" : ""}<QuestionnaireChoices>${plansCode}</QuestionnaireChoices><QuestionnaireError /></QuestionnaireItem><QuestionnaireItem name="features" multiple><QuestionnaireTitle>Which add-ons do you need?</QuestionnaireTitle>${hasDescriptions ? "<QuestionnaireDescription>Pick any, or skip.</QuestionnaireDescription>" : ""}<QuestionnaireChoices>${featuresCode}</QuestionnaireChoices></QuestionnaireItem><QuestionnaireActions><QuestionnairePrevious /><QuestionnaireSkip /><QuestionnaireNext /><QuestionnaireSubmit>Save answers</QuestionnaireSubmit></QuestionnaireActions></Questionnaire>`}
                tall
                controls={
                    <>
                        <PlaygroundControl
                            label="Shortcuts"
                            options={shortcutOptions}
                            value={shortcuts}
                            onChange={setShortcuts}
                        />
                        <PlaygroundControl
                            label="Descriptions"
                            options={descriptionOptions}
                            value={descriptions}
                            onChange={setDescriptions}
                        />
                    </>
                }
            >
                <Questionnaire
                    items={questionnaireItems}
                    shortcuts={shortcuts === "none" ? undefined : shortcuts}
                    onSubmit={handleSubmit}
                    className="w-96 max-w-full"
                >
                    <QuestionnaireProgress />
                    <QuestionnaireItem name="plan" required>
                        <QuestionnaireTitle>Which plan fits your team?</QuestionnaireTitle>
                        {hasDescriptions && (
                            <QuestionnaireDescription>
                                You can change it later.
                            </QuestionnaireDescription>
                        )}
                        <QuestionnaireChoices>
                            {plans.map(({ value, label, description }) => (
                                <QuestionnaireChoice key={value} value={value}>
                                    {label}
                                    {hasDescriptions && (
                                        <QuestionnaireChoiceDescription>
                                            {description}
                                        </QuestionnaireChoiceDescription>
                                    )}
                                </QuestionnaireChoice>
                            ))}
                        </QuestionnaireChoices>
                        <QuestionnaireError />
                    </QuestionnaireItem>
                    <QuestionnaireItem name="features" multiple>
                        <QuestionnaireTitle>Which add-ons do you need?</QuestionnaireTitle>
                        {hasDescriptions && (
                            <QuestionnaireDescription>Pick any, or skip.</QuestionnaireDescription>
                        )}
                        <QuestionnaireChoices>
                            {features.map(({ value, label }) => (
                                <QuestionnaireChoice key={value} value={value}>
                                    {label}
                                </QuestionnaireChoice>
                            ))}
                        </QuestionnaireChoices>
                    </QuestionnaireItem>
                    <QuestionnaireActions>
                        <QuestionnairePrevious />
                        <QuestionnaireSkip />
                        <QuestionnaireNext />
                        <QuestionnaireSubmit>Save answers</QuestionnaireSubmit>
                    </QuestionnaireActions>
                </Questionnaire>
            </ComponentPlayground>
        </ComponentPage>
    );
}
