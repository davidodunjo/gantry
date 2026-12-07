import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import SectionDividerDemoPreview, {
    sectionDividerDemoWidths,
} from "@/components/section-divider-demo/SectionDividerDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/section-divider")({
    validateSearch: validateBaseSearch,
    component: Page,
});

function Page() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [width, setWidth] = useState<(typeof sectionDividerDemoWidths)[number]>("column");

    return (
        <ComponentPage
            name="Section Divider"
            description="A thin rule that separates the sections of a page."
        >
            <ComponentPlayground
                stageKey={`${base}-${width}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Width"
                            options={sectionDividerDemoWidths}
                            value={width}
                            onChange={setWidth}
                        />
                    </div>
                }
            >
                <SectionDividerDemoPreview base={base} width={width} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
