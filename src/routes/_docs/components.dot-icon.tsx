import { dotIconSizeNames } from "@registry/styles/dot-icon";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import DotIconDemoPreview, { dotIconTones } from "@/components/dot-icon-demo/DotIconDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/dot-icon")({
    validateSearch: validateBaseSearch,
    component: DotIconPage,
});

const toneNames = Object.keys(dotIconTones) as (keyof typeof dotIconTones)[];

function DotIconPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [size, setSize] = useState<(typeof dotIconSizeNames)[number]>("default");
    const [tone, setTone] = useState<keyof typeof dotIconTones>("success");

    return (
        <ComponentPage
            name="Dot Icon"
            description="A small filled dot in the current text colour, for status and list markers."
        >
            <ComponentPlayground
                stageKey={`${base}-${size}-${tone}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Size"
                            options={dotIconSizeNames}
                            value={size}
                            onChange={setSize}
                        />
                        <PlaygroundControl
                            label="Colour"
                            options={toneNames}
                            value={tone}
                            onChange={setTone}
                        />
                    </div>
                }
            >
                <DotIconDemoPreview base={base} size={size} tone={tone} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
