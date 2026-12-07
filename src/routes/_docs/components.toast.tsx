import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import ToastDemoPreview from "@/components/toast-demo/ToastDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";

export const Route = createFileRoute("/_docs/components/toast")({ component: ToastPage });

function ToastPage() {
    const base = useComponentBase();

    return (
        <ComponentPage
            name="Toast"
            description="Tells the person something happened, like a saved change, then goes away on its own."
        >
            <ToastDemoPreview base={base} />
        </ComponentPage>
    );
}
