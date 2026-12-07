import {
    featuredIconColorNames,
    featuredIconSizeNames,
    featuredIconThemeNames,
} from "@registry/styles/featured-icon";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import FeaturedIconDemoPreview from "@/components/featured-icon-demo/FeaturedIconDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/featured-icon")({
    validateSearch: validateBaseSearch,
    component: FeaturedIconPage,
});

function FeaturedIconPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [size, setSize] = useState<(typeof featuredIconSizeNames)[number]>("lg");
    const [color, setColor] = useState<(typeof featuredIconColorNames)[number]>("default");
    const [theme, setTheme] = useState<(typeof featuredIconThemeNames)[number]>("light");

    return (
        <ComponentPage
            name="Featured Icon"
            description="A framed icon that gives an empty state, alert or feature a visual anchor."
        >
            <ComponentPlayground
                stageKey={`${base}-${size}-${color}-${theme}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Theme"
                            options={featuredIconThemeNames}
                            value={theme}
                            onChange={setTheme}
                        />
                        <PlaygroundControl
                            label="Color"
                            options={featuredIconColorNames}
                            value={color}
                            onChange={setColor}
                        />
                        <PlaygroundControl
                            label="Size"
                            options={featuredIconSizeNames}
                            value={size}
                            onChange={setSize}
                        />
                    </div>
                }
            >
                <FeaturedIconDemoPreview base={base} size={size} color={color} theme={theme} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
