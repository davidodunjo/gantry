import * as BaseButton from "@registry/bases/base/ui/button";
import * as BaseQuestionnaire from "@registry/bases/base/ui/questionnaire";
import * as UiSdkButton from "@registry/bases/ui-sdk/ui/button";
import * as UiSdkQuestionnaire from "@registry/bases/ui-sdk/ui/questionnaire";
import { useState } from "react";
import type { ComponentBase } from "@/configs/componentBases";

export const questionnaireDemoAnswers = ["one", "several"] as const;
export const questionnaireDemoHints = ["with hints", "labels only"] as const;

type QuestionnaireDemoPreviewProps = {
    base: ComponentBase;
    answers: (typeof questionnaireDemoAnswers)[number];
    hints: (typeof questionnaireDemoHints)[number];
};

const environments = [
    { value: "staging", label: "Staging", hint: "Safe to break, resets nightly" },
    { value: "preview", label: "Preview branch", hint: "A temporary URL for review" },
    { value: "production", label: "Production", hint: "Live to every customer" },
];

function describeResponse(response: string[] | null) {
    if (response === null) return "Press 1 to 3 to pick a row.";
    if (response.length === 0) return "Skipped";

    return `Answered: ${response.join(", ")}`;
}

function QuestionnaireDemoPreview({ base, answers, hints }: QuestionnaireDemoPreviewProps) {
    const {
        Questionnaire,
        QuestionnaireDescription,
        QuestionnaireFooter,
        QuestionnaireHeader,
        QuestionnaireOption,
        QuestionnaireOptions,
        QuestionnaireTitle,
    } = base === "base" ? BaseQuestionnaire : UiSdkQuestionnaire;
    const { Button } = base === "base" ? BaseButton : UiSdkButton;
    const [response, setResponse] = useState<string[] | null>(null);
    const isMultiple = answers === "several";

    return (
        <div className="flex w-96 max-w-full flex-col gap-3">
            <Questionnaire multiple={isMultiple} onSubmit={setResponse}>
                <QuestionnaireHeader>
                    <QuestionnaireTitle>
                        {isMultiple ? "Where should I deploy?" : "Which environment?"}
                    </QuestionnaireTitle>
                    <QuestionnaireDescription>
                        {isMultiple ? "Pick every place it should go." : "Pick one to continue."}
                    </QuestionnaireDescription>
                </QuestionnaireHeader>
                <QuestionnaireOptions>
                    {environments.map((environment) => (
                        <QuestionnaireOption
                            key={environment.value}
                            value={environment.value}
                            label={environment.label}
                            hint={hints === "with hints" ? environment.hint : undefined}
                        />
                    ))}
                </QuestionnaireOptions>
                <QuestionnaireFooter>
                    <Button type="button" variant="ghost" size="xs" onClick={() => setResponse([])}>
                        Skip
                    </Button>
                    <Button type="submit" size="xs">
                        Continue
                    </Button>
                </QuestionnaireFooter>
            </Questionnaire>
            <p className="text-xs text-muted-foreground" aria-live="polite">
                {describeResponse(response)}
            </p>
        </div>
    );
}

export default QuestionnaireDemoPreview;
