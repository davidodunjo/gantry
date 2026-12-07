import { createFileRoute } from "@tanstack/react-router";
import AlertDialogDemoPreview from "@/components/alert-dialog-demo/AlertDialogDemoPreview";
import ComponentPage from "@/components/ComponentPage";
import { useComponentBase } from "@/hooks/useComponentBase";

export const Route = createFileRoute("/_docs/components/alert-dialog")({
    component: AlertDialogPage,
});

function AlertDialogPage() {
    const base = useComponentBase();

    return (
        <ComponentPage
            name="Alert Dialog"
            description="Asks the person to confirm or cancel an action that matters, and can't be dismissed by clicking outside."
        >
            <AlertDialogDemoPreview base={base} />
        </ComponentPage>
    );
}
