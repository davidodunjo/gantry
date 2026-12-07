import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import SidebarDemoPreview, {
    sidebarDemoStates,
} from "@/components/sidebar-demo/SidebarDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/sidebar")({
    validateSearch: validateBaseSearch,
    component: SidebarPage,
});

function SidebarPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [state, setState] = useState<(typeof sidebarDemoStates)[number]>("expanded");

    return (
        <ComponentPage
            name="Sidebar"
            description="App navigation down the side: grouped rows, a collapsible section and a footer, shrinking to icons."
        >
            <ComponentPlayground
                stageKey={`${base}-${state}`}
                controls={
                    <PlaygroundControl
                        label="State"
                        options={sidebarDemoStates}
                        value={state}
                        onChange={setState}
                    />
                }
            >
                <SidebarDemoPreview base={base} collapsed={state === "collapsed"} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
