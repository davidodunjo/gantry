import { bubbleVariantNames } from "@registry/styles/bubble";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import BubbleDemoPreview, { bubbleDemoContents } from "@/components/bubble-demo/BubbleDemoPreview";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/bubble")({
    validateSearch: validateBaseSearch,
    component: BubblePage,
});

function BubblePage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [variant, setVariant] = useState<(typeof bubbleVariantNames)[number]>("default");
    const [content, setContent] = useState<(typeof bubbleDemoContents)[number]>("text");

    return (
        <ComponentPage
            name="Bubble"
            description="The rounded surface that holds one chat message's text."
        >
            <ComponentPlayground
                stageKey={`${base}-${variant}-${content}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Variant"
                            options={bubbleVariantNames}
                            value={variant}
                            onChange={setVariant}
                        />
                        <PlaygroundControl
                            label="Content"
                            options={bubbleDemoContents}
                            value={content}
                            onChange={setContent}
                        />
                    </div>
                }
            >
                <BubbleDemoPreview base={base} variant={variant} content={content} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
