import { createFileRoute } from "@tanstack/react-router";
import AlertDialogDemoPreview from "@/components/alert-dialog-demo/AlertDialogDemoPreview";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import ComponentPage from "@/components/ComponentPage";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/alert-dialog")({
    validateSearch: validateBaseSearch,
    component: AlertDialogPage,
});

function AlertDialogPage() {
    const { base = "ui-sdk" } = Route.useSearch();

    return (
        <ComponentPage
            name="Alert Dialog"
            description="Asks the person to confirm or cancel an action that matters, and can't be dismissed by clicking outside."
        >
            <ComponentPlayground stageKey={base} controls={null}>
                <AlertDialogDemoPreview base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
