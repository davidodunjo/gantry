import { createFileRoute } from "@tanstack/react-router";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import ComponentPage from "@/components/ComponentPage";
import DialogDemoControls from "@/components/dialog-demo/DialogDemoControls";
import DialogDemoPreview from "@/components/dialog-demo/DialogDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";
import { useDialogDemo } from "@/hooks/useDialogDemo";

export const Route = createFileRoute("/_docs/components/dialog")({
    validateSearch: validateBaseSearch,
    component: DialogPage,
});

function DialogPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const demo = useDialogDemo();

    return (
        <ComponentPage
            name="Dialog"
            description="Opens a focused task over the page and waits for the person to finish or dismiss it."
        >
            <ComponentPlayground stageKey={base} controls={<DialogDemoControls demo={demo} />}>
                <DialogDemoPreview demo={demo} base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
