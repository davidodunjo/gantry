import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import ScrollAreaDemoPreview, {
    scrollAreaDemoOrientations,
} from "@/components/scroll-area-demo/ScrollAreaDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/scroll-area")({
    component: ScrollAreaPage,
});

function ScrollAreaPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        orientation: { options: scrollAreaDemoOrientations, initial: "vertical" },
    });

    return (
        <ComponentPage
            name="Scroll Area"
            description="A region that scrolls natively, with the same slim scrollbar the whole app uses."
            playground={playground}
        >
            <ScrollAreaDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
