import {
    buttonGroupOrientationNames,
    buttonGroupVariantNames,
} from "@registry/styles/button-group";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ButtonGroupDemoPreview, {
    buttonGroupDemoContents,
} from "@/components/button-group-demo/ButtonGroupDemoPreview";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/button-group")({
    validateSearch: validateBaseSearch,
    component: ButtonGroupPage,
});

function ButtonGroupPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [variant, setVariant] = useState<(typeof buttonGroupVariantNames)[number]>("default");
    const [orientation, setOrientation] =
        useState<(typeof buttonGroupOrientationNames)[number]>("horizontal");
    const [content, setContent] = useState<(typeof buttonGroupDemoContents)[number]>("text");

    return (
        <ComponentPage
            name="Button Group"
            description="Joins related buttons into one bar, or into one filled pill."
        >
            <ComponentPlayground
                stageKey={`${base}-${variant}-${orientation}-${content}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Variant"
                            options={buttonGroupVariantNames}
                            value={variant}
                            onChange={setVariant}
                        />
                        <PlaygroundControl
                            label="Orientation"
                            options={buttonGroupOrientationNames}
                            value={orientation}
                            onChange={setOrientation}
                        />
                        <PlaygroundControl
                            label="Content"
                            options={buttonGroupDemoContents}
                            value={content}
                            onChange={setContent}
                        />
                    </div>
                }
            >
                <ButtonGroupDemoPreview
                    base={base}
                    variant={variant}
                    orientation={orientation}
                    content={content}
                />
            </ComponentPlayground>
        </ComponentPage>
    );
}
