import { createFileRoute } from "@tanstack/react-router";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import ComponentPage from "@/components/ComponentPage";
import ToastDemoPreview from "@/components/toast-demo/ToastDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/toast")({
    validateSearch: validateBaseSearch,
    component: ToastPage,
});

function ToastPage() {
    const { base = "ui-sdk" } = Route.useSearch();

    return (
        <ComponentPage
            name="Toast"
            description="Tells the person something happened, like a saved change, then goes away on its own."
        >
            <ComponentPlayground stageKey={base} controls={null}>
                <ToastDemoPreview base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
