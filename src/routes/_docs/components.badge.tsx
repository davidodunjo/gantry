import { badgeShapeNames, badgeSizeNames, badgeVariantNames } from "@registry/styles/badge";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import BadgeDemoPreview, { badgeDemoContents } from "@/components/badge-demo/BadgeDemoPreview";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/badge")({
    validateSearch: validateBaseSearch,
    component: BadgePage,
});

function BadgePage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [variant, setVariant] = useState<(typeof badgeVariantNames)[number]>("default");
    const [size, setSize] = useState<(typeof badgeSizeNames)[number]>("md");
    const [shape, setShape] = useState<(typeof badgeShapeNames)[number]>("pill");
    const [content, setContent] = useState<(typeof badgeDemoContents)[number]>("text");

    return (
        <ComponentPage name="Badge" description="Labels an item with a short status or category.">
            <ComponentPlayground
                stageKey={`${base}-${variant}-${size}-${shape}-${content}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Variant"
                            options={badgeVariantNames}
                            value={variant}
                            onChange={setVariant}
                        />
                        <PlaygroundControl
                            label="Size"
                            options={badgeSizeNames}
                            value={size}
                            onChange={setSize}
                        />
                        <PlaygroundControl
                            label="Shape"
                            options={badgeShapeNames}
                            value={shape}
                            onChange={setShape}
                        />
                        <PlaygroundControl
                            label="Content"
                            options={badgeDemoContents}
                            value={content}
                            onChange={setContent}
                        />
                    </div>
                }
            >
                <BadgeDemoPreview
                    base={base}
                    variant={variant}
                    size={size}
                    shape={shape}
                    content={content}
                />
            </ComponentPlayground>
        </ComponentPage>
    );
}
