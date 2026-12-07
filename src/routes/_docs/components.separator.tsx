import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import SeparatorDemoPreview, {
    separatorDemoOrientations,
} from "@/components/separator-demo/SeparatorDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/separator")({ component: SeparatorPage });

function SeparatorPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        orientation: { options: separatorDemoOrientations, initial: "horizontal" },
    });

    return (
        <ComponentPage
            name="Separator"
            description="Divides groups of content with a horizontal or vertical line."
            playground={playground}
        >
            <SeparatorDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
