import { itemSizeNames, itemVariantNames } from "@registry/styles/item";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import ItemDemoPreview, { itemDemoHints } from "@/components/item-demo/ItemDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/item")({
    validateSearch: validateBaseSearch,
    component: ItemPage,
});

function ItemPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [variant, setVariant] = useState<(typeof itemVariantNames)[number]>("outline");
    const [size, setSize] = useState<(typeof itemSizeNames)[number]>("default");
    const [hint, setHint] = useState<(typeof itemDemoHints)[number]>("with hint");

    return (
        <ComponentPage
            name="Item"
            description="A row with media, a title, an optional hint and actions, for lists of things."
        >
            <ComponentPlayground
                stageKey={`${base}-${variant}-${size}-${hint}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Variant"
                            options={itemVariantNames}
                            value={variant}
                            onChange={setVariant}
                        />
                        <PlaygroundControl
                            label="Size"
                            options={itemSizeNames}
                            value={size}
                            onChange={setSize}
                        />
                        <PlaygroundControl
                            label="Hint"
                            options={itemDemoHints}
                            value={hint}
                            onChange={setHint}
                        />
                    </div>
                }
            >
                <ItemDemoPreview base={base} variant={variant} size={size} hint={hint} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
