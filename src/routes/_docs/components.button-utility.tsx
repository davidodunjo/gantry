import { buttonUtilityColorNames, buttonUtilitySizeNames } from "@registry/styles/button-utility";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ButtonUtilityDemoPreview from "@/components/button-utility-demo/ButtonUtilityDemoPreview";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/button-utility")({
    validateSearch: validateBaseSearch,
    component: ButtonUtilityPage,
});

const states = ["idle", "disabled"] as const;

function ButtonUtilityPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [size, setSize] = useState<(typeof buttonUtilitySizeNames)[number]>("default");
    const [color, setColor] = useState<(typeof buttonUtilityColorNames)[number]>("secondary");
    const [state, setState] = useState<(typeof states)[number]>("idle");

    return (
        <ComponentPage
            name="Button Utility"
            description="A small icon-only button with a built-in tooltip, for toolbars and table rows."
        >
            <ComponentPlayground
                stageKey={`${base}-${size}-${color}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Color"
                            options={buttonUtilityColorNames}
                            value={color}
                            onChange={setColor}
                        />
                        <PlaygroundControl
                            label="Size"
                            options={buttonUtilitySizeNames}
                            value={size}
                            onChange={setSize}
                        />
                        <PlaygroundControl
                            label="State"
                            options={states}
                            value={state}
                            onChange={setState}
                        />
                    </div>
                }
            >
                <ButtonUtilityDemoPreview
                    base={base}
                    size={size}
                    color={color}
                    disabled={state === "disabled"}
                />
            </ComponentPlayground>
        </ComponentPage>
    );
}
