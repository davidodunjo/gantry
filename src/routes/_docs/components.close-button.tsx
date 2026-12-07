import { closeButtonSizeNames, closeButtonThemeNames } from "@registry/styles/close-button";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import CloseButtonDemoPreview from "@/components/close-button-demo/CloseButtonDemoPreview";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/close-button")({
    validateSearch: validateBaseSearch,
    component: CloseButtonPage,
});

const states = ["idle", "disabled"] as const;

function CloseButtonPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [size, setSize] = useState<(typeof closeButtonSizeNames)[number]>("default");
    const [theme, setTheme] = useState<(typeof closeButtonThemeNames)[number]>("light");
    const [state, setState] = useState<(typeof states)[number]>("idle");

    return (
        <ComponentPage
            name="Close Button"
            description="A quiet icon button that dismisses a dialog, sheet, banner or tag."
        >
            <ComponentPlayground
                stageKey={`${base}-${size}-${theme}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Size"
                            options={closeButtonSizeNames}
                            value={size}
                            onChange={setSize}
                        />
                        <PlaygroundControl
                            label="Theme"
                            options={closeButtonThemeNames}
                            value={theme}
                            onChange={setTheme}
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
                <CloseButtonDemoPreview
                    base={base}
                    size={size}
                    theme={theme}
                    disabled={state === "disabled"}
                />
            </ComponentPlayground>
        </ComponentPage>
    );
}
