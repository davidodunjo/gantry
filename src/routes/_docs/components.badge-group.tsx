import {
    badgeGroupAlignNames,
    badgeGroupSizeNames,
    badgeGroupVariantNames,
} from "@registry/styles/badge-group";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import BadgeGroupDemoPreview from "@/components/badge-group-demo/BadgeGroupDemoPreview";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/badge-group")({
    validateSearch: validateBaseSearch,
    component: BadgeGroupPage,
});

function BadgeGroupPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [variant, setVariant] = useState<(typeof badgeGroupVariantNames)[number]>("default");
    const [size, setSize] = useState<(typeof badgeGroupSizeNames)[number]>("default");
    const [align, setAlign] = useState<(typeof badgeGroupAlignNames)[number]>("leading");

    return (
        <ComponentPage
            name="Badge Group"
            description="A banner pill that pairs a small badge with a line of text, to announce something new."
        >
            <ComponentPlayground
                stageKey={`${base}-${variant}-${size}-${align}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Variant"
                            options={badgeGroupVariantNames}
                            value={variant}
                            onChange={setVariant}
                        />
                        <PlaygroundControl
                            label="Size"
                            options={badgeGroupSizeNames}
                            value={size}
                            onChange={setSize}
                        />
                        <PlaygroundControl
                            label="Align"
                            options={badgeGroupAlignNames}
                            value={align}
                            onChange={setAlign}
                        />
                    </div>
                }
            >
                <BadgeGroupDemoPreview base={base} variant={variant} size={size} align={align} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
