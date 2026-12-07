import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import DialogDemoPreview, {
    dialogDemoCloseButtons,
    dialogDemoFooters,
} from "@/components/dialog-demo/DialogDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/dialog")({ component: DialogPage });

function DialogPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        footer: { options: dialogDemoFooters, initial: "actions", restage: false },
        closeButton: { options: dialogDemoCloseButtons, initial: "shown", restage: false },
    });

    return (
        <ComponentPage
            name="Dialog"
            description="Opens a focused task over the page and waits for the person to finish or dismiss it."
            playground={playground}
        >
            <DialogDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
