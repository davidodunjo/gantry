import { textareaSizeNames } from "@registry/styles/input";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import TextareaDemoPreview from "@/components/textarea-demo/TextareaDemoPreview";
import { fieldDemoStates } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/textarea")({ component: TextareaPage });

function TextareaPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: textareaSizeNames, initial: "default" },
        state: { options: fieldDemoStates, initial: "idle", restage: false },
    });

    return (
        <ComponentPage
            name="Textarea"
            description="Enters several lines of text that grow with their content."
            playground={playground}
        >
            <TextareaDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
