import { illustrationNames, illustrationSizeNames } from "@registry/styles/illustration-parts";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import IllustrationDemoPreview from "@/components/illustration-demo/IllustrationDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/illustration")({
    validateSearch: validateBaseSearch,
    component: Page,
});

function Page() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [type, setType] = useState<(typeof illustrationNames)[number]>("box");
    const [size, setSize] = useState<(typeof illustrationSizeNames)[number]>("lg");

    return (
        <ComponentPage
            name="Illustration"
            description="Spot illustrations for empty and error states, with an icon in the middle."
        >
            <ComponentPlayground
                stageKey={`${base}-${type}-${size}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Illustration"
                            options={illustrationNames}
                            value={type}
                            onChange={setType}
                        />
                        <PlaygroundControl
                            label="Size"
                            options={illustrationSizeNames}
                            value={size}
                            onChange={setSize}
                        />
                    </div>
                }
            >
                <IllustrationDemoPreview base={base} type={type} size={size} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
