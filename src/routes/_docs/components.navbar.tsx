import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import NavbarDemoPreview, {
    navbarDemoSecondaries,
} from "@/components/navbar-demo/NavbarDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/navbar")({
    validateSearch: validateBaseSearch,
    component: NavbarPage,
});

function NavbarPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [secondary, setSecondary] = useState<(typeof navbarDemoSecondaries)[number]>("none");

    return (
        <ComponentPage
            name="Navbar"
            description="The top bar of an app: a brand, the main links and icon actions, with an optional second row."
        >
            <ComponentPlayground
                stageKey={`${base}-${secondary}`}
                controls={
                    <PlaygroundControl
                        label="Second row"
                        options={navbarDemoSecondaries}
                        value={secondary}
                        onChange={setSecondary}
                    />
                }
            >
                <NavbarDemoPreview base={base} secondary={secondary} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
