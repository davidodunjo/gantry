import { spinnerSizeNames } from "@registry/styles/spinner";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import SpinnerDemoPreview, {
    spinnerDemoContents,
} from "@/components/spinner-demo/SpinnerDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/spinner")({
    validateSearch: validateBaseSearch,
    component: SpinnerPage,
});

function SpinnerPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [size, setSize] = useState<(typeof spinnerSizeNames)[number]>("default");
    const [content, setContent] = useState<(typeof spinnerDemoContents)[number]>("with label");

    return (
        <ComponentPage name="Spinner" description="Shows that something is loading.">
            <ComponentPlayground
                stageKey={`${base}-${size}-${content}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Size"
                            options={spinnerSizeNames}
                            value={size}
                            onChange={setSize}
                        />
                        <PlaygroundControl
                            label="Content"
                            options={spinnerDemoContents}
                            value={content}
                            onChange={setContent}
                        />
                    </div>
                }
            >
                <SpinnerDemoPreview base={base} size={size} content={content} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
