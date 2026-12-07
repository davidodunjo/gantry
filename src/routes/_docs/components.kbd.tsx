import { kbdVariantNames } from "@registry/styles/kbd";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import KbdDemoPreview, { kbdDemoContents } from "@/components/kbd-demo/KbdDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/kbd")({
    validateSearch: validateBaseSearch,
    component: KbdPage,
});

function KbdPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [variant, setVariant] = useState<(typeof kbdVariantNames)[number]>("default");
    const [content, setContent] = useState<(typeof kbdDemoContents)[number]>("group");

    return (
        <ComponentPage name="Kbd" description="Shows a key or a shortcut as a small key cap.">
            <ComponentPlayground
                stageKey={`${base}-${variant}-${content}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Variant"
                            options={kbdVariantNames}
                            value={variant}
                            onChange={setVariant}
                        />
                        <PlaygroundControl
                            label="Content"
                            options={kbdDemoContents}
                            value={content}
                            onChange={setContent}
                        />
                    </div>
                }
            >
                <KbdDemoPreview base={base} variant={variant} content={content} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
