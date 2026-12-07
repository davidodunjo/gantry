import { createFileRoute } from "@tanstack/react-router";
import ButtonDemoControls from "@/components/button-demo/ButtonDemoControls";
import ButtonDemoPreview from "@/components/button-demo/ButtonDemoPreview";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import ComponentPage from "@/components/ComponentPage";
import { validateBaseSearch } from "@/configs/componentBases";
import { useButtonDemo } from "@/hooks/useButtonDemo";

export const Route = createFileRoute("/_docs/components/button")({
    validateSearch: validateBaseSearch,
    component: ButtonPage,
});

function ButtonPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const demo = useButtonDemo();

    return (
        <ComponentPage name="Button" description="Starts an action or submits a form.">
            <ComponentPlayground
                stageKey={`${base}-${demo.variant}-${demo.buttonSize}-${demo.icon}`}
                controls={<ButtonDemoControls demo={demo} />}
            >
                <ButtonDemoPreview demo={demo} base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
