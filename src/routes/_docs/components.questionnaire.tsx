import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import QuestionnaireDemoPreview, {
    questionnaireDemoAnswers,
    questionnaireDemoHints,
} from "@/components/questionnaire-demo/QuestionnaireDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/questionnaire")({
    component: QuestionnairePage,
});

function QuestionnairePage() {
    const base = useComponentBase();
    const playground = usePlayground({
        answers: { options: questionnaireDemoAnswers, initial: "one" },
        hints: { options: questionnaireDemoHints, initial: "with hints" },
    });

    return (
        <ComponentPage
            name="Questionnaire"
            description="A question an agent asks mid-conversation, answered by picking one or more rows."
            playground={playground}
        >
            <QuestionnaireDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
