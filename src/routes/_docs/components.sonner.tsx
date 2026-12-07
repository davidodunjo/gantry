import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import SonnerDemoPreview from "@/components/sonner-demo/SonnerDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";

export const Route = createFileRoute("/_docs/components/sonner")({ component: SonnerPage });

function SonnerPage() {
    const base = useComponentBase();

    return (
        <ComponentPage
            name="Sonner"
            description="Toasts with Sonner's one-line API: call toast() from anywhere and one Toaster shows them."
        >
            <SonnerDemoPreview base={base} />
        </ComponentPage>
    );
}
