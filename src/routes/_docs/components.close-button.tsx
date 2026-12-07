import { closeButtonSizeNames, closeButtonThemeNames } from "@registry/styles/close-button";
import { createFileRoute } from "@tanstack/react-router";
import CloseButtonDemoPreview from "@/components/close-button-demo/CloseButtonDemoPreview";
import ComponentPage from "@/components/ComponentPage";
import { disabledDemoStates } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/close-button")({
    component: CloseButtonPage,
});

function CloseButtonPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: closeButtonSizeNames, initial: "default" },
        theme: { options: closeButtonThemeNames, initial: "light" },
        state: { options: disabledDemoStates, initial: "idle", restage: false },
    });

    return (
        <ComponentPage
            name="Close Button"
            description="A quiet icon button that dismisses a dialog, sheet, banner or tag."
            playground={playground}
        >
            <CloseButtonDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
