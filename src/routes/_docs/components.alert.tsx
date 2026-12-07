import { alertVariantNames } from "@registry/styles/alert";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import AlertDemoPreview, { alertDemoContents } from "@/components/alert-demo/AlertDemoPreview";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/alert")({
    validateSearch: validateBaseSearch,
    component: AlertPage,
});

function AlertPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [variant, setVariant] = useState<(typeof alertVariantNames)[number]>("default");
    const [content, setContent] =
        useState<(typeof alertDemoContents)[number]>("title and description");

    return (
        <ComponentPage
            name="Alert"
            description="A message that stays on the page until the problem or news it carries is dealt with."
        >
            <ComponentPlayground
                stageKey={`${base}-${variant}-${content}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Variant"
                            options={alertVariantNames}
                            value={variant}
                            onChange={setVariant}
                        />
                        <PlaygroundControl
                            label="Content"
                            options={alertDemoContents}
                            value={content}
                            onChange={setContent}
                        />
                    </div>
                }
            >
                <AlertDemoPreview base={base} variant={variant} content={content} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
