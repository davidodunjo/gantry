import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import QuestionnaireDemoPreview, {
    questionnaireDemoHints,
    questionnaireDemoModes,
} from "@/components/questionnaire-demo/QuestionnaireDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/questionnaire")({
    validateSearch: validateBaseSearch,
    component: QuestionnairePage,
});

function QuestionnairePage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [mode, setMode] = useState<(typeof questionnaireDemoModes)[number]>("one");
    const [hint, setHint] = useState<(typeof questionnaireDemoHints)[number]>("with hints");

    return (
        <ComponentPage
            name="Questionnaire"
            description="A question an agent asks mid-conversation, answered by picking one or more rows."
        >
            <ComponentPlayground
                stageKey={`${base}-${mode}-${hint}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Answers"
                            options={questionnaireDemoModes}
                            value={mode}
                            onChange={setMode}
                        />
                        <PlaygroundControl
                            label="Hints"
                            options={questionnaireDemoHints}
                            value={hint}
                            onChange={setHint}
                        />
                    </div>
                }
            >
                <QuestionnaireDemoPreview base={base} mode={mode} hint={hint} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
