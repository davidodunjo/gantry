import { type TagSize, tagSizeNames } from "@registry/styles/tag";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import TagDemoPreview, {
    tagDemoContents,
    tagDemoRemovable,
    tagDemoSelections,
} from "@/components/tag-demo/TagDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/tag")({
    validateSearch: validateBaseSearch,
    component: TagPage,
});

function TagPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [size, setSize] = useState<TagSize>("default");
    const [content, setContent] = useState<(typeof tagDemoContents)[number]>("text");
    const [selection, setSelection] = useState<(typeof tagDemoSelections)[number]>("none");
    const [removable, setRemovable] = useState<(typeof tagDemoRemovable)[number]>("no");

    return (
        <ComponentPage
            name="Tag"
            description="A chip for a topic, filter or value that can be selected or removed."
        >
            <ComponentPlayground
                stageKey={`${base}-${size}-${content}-${selection}-${removable}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Size"
                            options={tagSizeNames}
                            value={size}
                            onChange={setSize}
                        />
                        <PlaygroundControl
                            label="Content"
                            options={tagDemoContents}
                            value={content}
                            onChange={setContent}
                        />
                        <PlaygroundControl
                            label="Selection"
                            options={tagDemoSelections}
                            value={selection}
                            onChange={setSelection}
                        />
                        <PlaygroundControl
                            label="Removable"
                            options={tagDemoRemovable}
                            value={removable}
                            onChange={setRemovable}
                        />
                    </div>
                }
            >
                <TagDemoPreview
                    base={base}
                    size={size}
                    content={content}
                    selection={selection}
                    removable={removable}
                />
            </ComponentPlayground>
        </ComponentPage>
    );
}
