import { createFileRoute } from "@tanstack/react-router";
import AspectRatioDemoPreview, {
    aspectRatioDemoRatios,
} from "@/components/aspect-ratio-demo/AspectRatioDemoPreview";
import ComponentPage from "@/components/ComponentPage";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/aspect-ratio")({
    component: AspectRatioPage,
});

function AspectRatioPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        ratio: { options: aspectRatioDemoRatios, initial: "16:9" },
    });

    return (
        <ComponentPage
            name="Aspect Ratio"
            description="Keeps its content at a fixed width-to-height ratio at any width."
            playground={playground}
        >
            <AspectRatioDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
