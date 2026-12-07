import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import NavigationMenuDemoPreview, {
    navigationMenuDemoContents,
} from "@/components/navigation-menu-demo/NavigationMenuDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/navigation-menu")({
    validateSearch: validateBaseSearch,
    component: NavigationMenuPage,
});

function NavigationMenuPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [content, setContent] = useState<(typeof navigationMenuDemoContents)[number]>("hints");

    return (
        <ComponentPage
            name="Navigation Menu"
            description="A site's main links, grouped into panels that open from a row of triggers."
        >
            <ComponentPlayground
                stageKey={`${base}-${content}`}
                controls={
                    <PlaygroundControl
                        label="Panel rows"
                        options={navigationMenuDemoContents}
                        value={content}
                        onChange={setContent}
                    />
                }
            >
                <NavigationMenuDemoPreview base={base} content={content} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
