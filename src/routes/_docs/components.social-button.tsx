import {
    type Social,
    socialNames,
    socialSizeNames,
    socialThemeNames,
} from "@registry/styles/social-button";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import SocialButtonDemoPreview, {
    socialDemoLabels,
} from "@/components/social-button-demo/SocialButtonDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/social-button")({
    validateSearch: validateBaseSearch,
    component: SocialButtonPage,
});

const states = ["idle", "disabled"] as const;

function SocialButtonPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [social, setSocial] = useState<Social>("google");
    const [theme, setTheme] = useState<(typeof socialThemeNames)[number]>("brand");
    const [size, setSize] = useState<(typeof socialSizeNames)[number]>("lg");
    const [label, setLabel] = useState<(typeof socialDemoLabels)[number]>("label");
    const [state, setState] = useState<(typeof states)[number]>("idle");

    return (
        <ComponentPage
            name="Social Button"
            description="Signs in or signs up with a social network, in its own colours or in neutral ones."
        >
            <ComponentPlayground
                stageKey={`${base}-${social}-${theme}-${size}-${label}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Social"
                            options={socialNames}
                            value={social}
                            onChange={setSocial}
                        />
                        <PlaygroundControl
                            label="Theme"
                            options={socialThemeNames}
                            value={theme}
                            onChange={setTheme}
                        />
                        <PlaygroundControl
                            label="Size"
                            options={socialSizeNames}
                            value={size}
                            onChange={setSize}
                        />
                        <PlaygroundControl
                            label="Label"
                            options={socialDemoLabels}
                            value={label}
                            onChange={setLabel}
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
                <SocialButtonDemoPreview
                    base={base}
                    social={social}
                    theme={theme}
                    size={size}
                    label={label}
                    disabled={state === "disabled"}
                />
            </ComponentPlayground>
        </ComponentPage>
    );
}
