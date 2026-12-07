import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import DirectionDemoPreview, {
    directionDemoDirections,
} from "@/components/direction-demo/DirectionDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/direction")({ component: DirectionPage });

function DirectionPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        direction: { options: directionDemoDirections, initial: "ltr" },
    });

    return (
        <ComponentPage
            name="Direction"
            description="Tells components whether text runs left to right or right to left, so arrows and keys follow."
            playground={playground}
        >
            <DirectionDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
