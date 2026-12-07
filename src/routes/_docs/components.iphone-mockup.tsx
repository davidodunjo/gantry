import { iphoneMockupThemeNames } from "@registry/styles/iphone-mockup";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import IPhoneMockupDemoPreview, {
    iphoneMockupDemoScreens,
} from "@/components/iphone-mockup-demo/IPhoneMockupDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/iphone-mockup")({
    validateSearch: validateBaseSearch,
    component: Page,
});

function Page() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [theme, setTheme] = useState<(typeof iphoneMockupThemeNames)[number]>("auto");
    const [screens, setScreens] = useState<(typeof iphoneMockupDemoScreens)[number]>("one screen");

    return (
        <ComponentPage
            name="iPhone Mockup"
            description="A phone frame that shows a screenshot, in a light or dark body."
        >
            <ComponentPlayground
                stageKey={`${base}-${theme}-${screens}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Frame"
                            options={iphoneMockupThemeNames}
                            value={theme}
                            onChange={setTheme}
                        />
                        <PlaygroundControl
                            label="Screen"
                            options={iphoneMockupDemoScreens}
                            value={screens}
                            onChange={setScreens}
                        />
                    </div>
                }
            >
                <IPhoneMockupDemoPreview base={base} theme={theme} screens={screens} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
