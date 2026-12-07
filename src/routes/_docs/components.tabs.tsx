import {
    type TabsSize,
    type TabsVariant,
    tabsSizeNames,
    tabsVariantNames,
} from "@registry/styles/tabs";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import TabsDemoPreview, {
    tabsDemoContents,
    tabsDemoOrientations,
} from "@/components/tabs-demo/TabsDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/tabs")({
    validateSearch: validateBaseSearch,
    component: TabsPage,
});

function TabsPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [variant, setVariant] = useState<TabsVariant>("default");
    const [size, setSize] = useState<TabsSize>("default");
    const [orientation, setOrientation] =
        useState<(typeof tabsDemoOrientations)[number]>("horizontal");
    const [content, setContent] = useState<(typeof tabsDemoContents)[number]>("text");

    return (
        <ComponentPage
            name="Tabs"
            description="Switches between related panels that share the same space."
        >
            <ComponentPlayground
                stageKey={`${base}-${variant}-${size}-${orientation}-${content}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Variant"
                            options={tabsVariantNames}
                            value={variant}
                            onChange={setVariant}
                        />
                        <PlaygroundControl
                            label="Size"
                            options={tabsSizeNames}
                            value={size}
                            onChange={setSize}
                        />
                        <PlaygroundControl
                            label="Orientation"
                            options={tabsDemoOrientations}
                            value={orientation}
                            onChange={setOrientation}
                        />
                        <PlaygroundControl
                            label="Content"
                            options={tabsDemoContents}
                            value={content}
                            onChange={setContent}
                        />
                    </div>
                }
            >
                <TabsDemoPreview
                    base={base}
                    variant={variant}
                    size={size}
                    orientation={orientation}
                    content={content}
                />
            </ComponentPlayground>
        </ComponentPage>
    );
}
