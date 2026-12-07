import { buttonUtilityColorNames, buttonUtilitySizeNames } from "@registry/styles/button-utility";
import { createFileRoute } from "@tanstack/react-router";
import ButtonUtilityDemoPreview from "@/components/button-utility-demo/ButtonUtilityDemoPreview";
import ComponentPage from "@/components/ComponentPage";
import { disabledDemoStates } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/button-utility")({
    component: ButtonUtilityPage,
});

function ButtonUtilityPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        color: { options: buttonUtilityColorNames, initial: "secondary" },
        size: { options: buttonUtilitySizeNames, initial: "default" },
        state: { options: disabledDemoStates, initial: "idle", restage: false },
    });

    return (
        <ComponentPage
            name="Button Utility"
            description="A small icon-only button with a built-in tooltip, for toolbars and table rows."
            playground={playground}
        >
            <ButtonUtilityDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
