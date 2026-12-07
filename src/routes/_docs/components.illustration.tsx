import { illustrationNames, illustrationSizeNames } from "@registry/styles/illustration-parts";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import IllustrationDemoPreview from "@/components/illustration-demo/IllustrationDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/illustration")({
    component: IllustrationPage,
});

function IllustrationPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        illustration: { options: illustrationNames, initial: "box" },
        size: { options: illustrationSizeNames, initial: "lg" },
    });

    return (
        <ComponentPage
            name="Illustration"
            description="Spot illustrations for empty and error states, with an icon in the middle."
            playground={playground}
        >
            <IllustrationDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
