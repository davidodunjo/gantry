import { Button as BaseButton } from "@registry/bases/base/ui/button";
import * as BaseQuestionnaire from "@registry/bases/base/ui/questionnaire";
import { Button as UiSdkButton } from "@registry/bases/ui-sdk/ui/button";
import * as UiSdkQuestionnaire from "@registry/bases/ui-sdk/ui/questionnaire";
import { useState } from "react";
import type { ComponentBase } from "@/configs/componentBases";

export const questionnaireDemoModes = ["one", "several"] as const;
export const questionnaireDemoHints = ["with hints", "labels only"] as const;

type QuestionnaireDemoPreviewProps = {
    base: ComponentBase;
    mode: (typeof questionnaireDemoModes)[number];
    hint: (typeof questionnaireDemoHints)[number];
};

const options = [
    { value: "staging", label: "Staging", hint: "Safe to break, resets nightly" },
    { value: "preview", label: "Preview branch", hint: "A temporary URL for review" },
    { value: "production", label: "Production", hint: "Live to every customer" },
];

function QuestionnaireDemoPreview({ base, mode, hint }: QuestionnaireDemoPreviewProps) {
    const isBase = base === "base";
    const {
        Questionnaire,
        QuestionnaireDescription,
        QuestionnaireFooter,
        QuestionnaireHeader,
        QuestionnaireOption,
        QuestionnaireOptions,
        QuestionnaireTitle,
    } = isBase ? BaseQuestionnaire : UiSdkQuestionnaire;
    const Button = isBase ? BaseButton : UiSdkButton;
    const [answer, setAnswer] = useState<string[] | null>(null);
    const isMultiple = mode === "several";

    return (
        <div className="flex w-96 max-w-full flex-col gap-3">
            <Questionnaire multiple={isMultiple} onSubmit={setAnswer}>
                <QuestionnaireHeader>
                    <QuestionnaireTitle>
                        {isMultiple ? "Where should I deploy?" : "Which environment?"}
                    </QuestionnaireTitle>
                    <QuestionnaireDescription>
                        {isMultiple ? "Pick every place it should go." : "Pick one to continue."}
                    </QuestionnaireDescription>
                </QuestionnaireHeader>
                <QuestionnaireOptions>
                    {options.map((option) => (
                        <QuestionnaireOption
                            key={option.value}
                            value={option.value}
                            label={option.label}
                            hint={hint === "with hints" ? option.hint : undefined}
                        />
                    ))}
                </QuestionnaireOptions>
                <QuestionnaireFooter>
                    <Button type="button" variant="ghost" size="xs" onClick={() => setAnswer([])}>
                        Skip
                    </Button>
                    <Button type="submit" size="xs">
                        Continue
                    </Button>
                </QuestionnaireFooter>
            </Questionnaire>
            <p className="text-xs text-muted-foreground" aria-live="polite">
                {answer === null
                    ? "Press 1 to 3 to pick a row."
                    : answer.length
                      ? `Answered: ${answer.join(", ")}`
                      : "Skipped"}
            </p>
        </div>
    );
}

export default QuestionnaireDemoPreview;
