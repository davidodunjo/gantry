import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import SkeletonDemoPreview, {
    skeletonDemoLayouts,
} from "@/components/skeleton-demo/SkeletonDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/skeleton")({ component: SkeletonPage });

function SkeletonPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        layout: { options: skeletonDemoLayouts, initial: "profile" },
    });

    return (
        <ComponentPage
            name="Skeleton"
            description="A placeholder shaped like the content that is on its way."
            playground={playground}
        >
            <SkeletonDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
