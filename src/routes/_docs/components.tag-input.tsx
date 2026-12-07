import { tagInputSizeNames } from "@registry/styles/tag-input";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import TagInputDemoPreview from "@/components/tag-input-demo/TagInputDemoPreview";
import { fieldDemoStates } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/tag-input")({ component: TagInputPage });

function TagInputPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: tagInputSizeNames, initial: "default" },
        state: { options: fieldDemoStates, initial: "idle", restage: false },
    });

    return (
        <ComponentPage
            name="Tag Input"
            description="Turns typed words into removable tags inside one field, such as labels or email addresses."
            playground={playground}
        >
            <TagInputDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
