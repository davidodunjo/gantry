import { alertVariantNames } from "@registry/styles/alert";
import { createFileRoute } from "@tanstack/react-router";
import AlertDemoPreview, { alertDemoContents } from "@/components/alert-demo/AlertDemoPreview";
import ComponentPage from "@/components/ComponentPage";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/alert")({ component: AlertPage });

function AlertPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        variant: { options: alertVariantNames, initial: "default" },
        content: { options: alertDemoContents, initial: "title and description" },
    });

    return (
        <ComponentPage
            name="Alert"
            description="A message that stays on the page until the problem or news it carries is dealt with."
            playground={playground}
        >
            <AlertDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
