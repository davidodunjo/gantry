import { createFileRoute } from "@tanstack/react-router";
import ButtonDemoPreview from "@/components/button-demo/ButtonDemoPreview";
import ComponentPage from "@/components/ComponentPage";
import { useButtonDemo } from "@/hooks/useButtonDemo";
import { useComponentBase } from "@/hooks/useComponentBase";

export const Route = createFileRoute("/_docs/components/button")({ component: ButtonPage });

function ButtonPage() {
    const base = useComponentBase();
    const { playground } = useButtonDemo();

    return (
        <ComponentPage
            name="Button"
            description="Starts an action or submits a form."
            playground={playground}
        >
            <ButtonDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
