import { type TagInputSize, tagInputSizeNames } from "@registry/styles/tag-input";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import ComponentPage from "@/components/ComponentPage";
import FieldDemoControls from "@/components/field-demo/FieldDemoControls";
import TagInputDemoPreview from "@/components/tag-input-demo/TagInputDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";
import { useFieldDemo } from "@/hooks/useFieldDemo";

export const Route = createFileRoute("/_docs/components/tag-input")({
    validateSearch: validateBaseSearch,
    component: TagInputPage,
});

function TagInputPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const demo = useFieldDemo<TagInputSize>("default");

    return (
        <ComponentPage
            name="Tag Input"
            description="Turns typed words into removable tags inside one field, such as labels or email addresses."
        >
            <ComponentPlayground
                stageKey={`${base}-${demo.size}`}
                controls={<FieldDemoControls demo={demo} sizes={tagInputSizeNames} />}
            >
                <TagInputDemoPreview demo={demo} base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
