import { createFileRoute } from "@tanstack/react-router";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import ComponentPage from "@/components/ComponentPage";
import SonnerDemoPreview from "@/components/sonner-demo/SonnerDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/sonner")({
    validateSearch: validateBaseSearch,
    component: SonnerPage,
});

function SonnerPage() {
    const { base = "ui-sdk" } = Route.useSearch();

    return (
        <ComponentPage
            name="Sonner"
            description="Toasts with Sonner's one-line API: call toast() from anywhere and one Toaster shows them."
        >
            <ComponentPlayground stageKey={base} controls={null}>
                <SonnerDemoPreview base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
