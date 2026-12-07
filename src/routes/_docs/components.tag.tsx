import { tagSizeNames } from "@registry/styles/tag";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import TagDemoPreview, {
    tagDemoContents,
    tagDemoRemovable,
    tagDemoSelections,
} from "@/components/tag-demo/TagDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/tag")({ component: TagPage });

function TagPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: tagSizeNames, initial: "default" },
        content: { options: tagDemoContents, initial: "text" },
        selection: { options: tagDemoSelections, initial: "none" },
        removable: { options: tagDemoRemovable, initial: "no" },
    });

    return (
        <ComponentPage
            name="Tag"
            description="A chip for a topic, filter or value that can be selected or removed."
            playground={playground}
        >
            <TagDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
