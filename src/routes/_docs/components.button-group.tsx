import {
    buttonGroupOrientationNames,
    buttonGroupVariantNames,
} from "@registry/styles/button-group";
import { createFileRoute } from "@tanstack/react-router";
import ButtonGroupDemoPreview, {
    buttonGroupDemoContents,
} from "@/components/button-group-demo/ButtonGroupDemoPreview";
import ComponentPage from "@/components/ComponentPage";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/button-group")({
    component: ButtonGroupPage,
});

function ButtonGroupPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        variant: { options: buttonGroupVariantNames, initial: "default" },
        orientation: { options: buttonGroupOrientationNames, initial: "horizontal" },
        content: { options: buttonGroupDemoContents, initial: "text" },
    });

    return (
        <ComponentPage
            name="Button Group"
            description="Joins related buttons into one bar, or into one filled pill."
            playground={playground}
        >
            <ButtonGroupDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
