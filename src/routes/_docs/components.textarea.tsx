import { type TextareaSize, textareaSizeNames } from "@registry/styles/input";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import ComponentPage from "@/components/ComponentPage";
import FieldDemoControls from "@/components/field-demo/FieldDemoControls";
import TextareaDemoPreview from "@/components/textarea-demo/TextareaDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";
import { useFieldDemo } from "@/hooks/useFieldDemo";

export const Route = createFileRoute("/_docs/components/textarea")({
    validateSearch: validateBaseSearch,
    component: TextareaPage,
});

function TextareaPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const demo = useFieldDemo<TextareaSize>("default");

    return (
        <ComponentPage
            name="Textarea"
            description="Enters several lines of text that grow with their content."
        >
            <ComponentPlayground
                stageKey={`${base}-${demo.size}`}
                controls={<FieldDemoControls demo={demo} sizes={textareaSizeNames} />}
            >
                <TextareaDemoPreview demo={demo} base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
