import {
    featuredIconColorNames,
    featuredIconSizeNames,
    featuredIconThemeNames,
} from "@registry/styles/featured-icon";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import FeaturedIconDemoPreview from "@/components/featured-icon-demo/FeaturedIconDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/featured-icon")({
    component: FeaturedIconPage,
});

function FeaturedIconPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        theme: { options: featuredIconThemeNames, initial: "light" },
        color: { options: featuredIconColorNames, initial: "default" },
        size: { options: featuredIconSizeNames, initial: "lg" },
    });

    return (
        <ComponentPage
            name="Featured Icon"
            description="A framed icon that gives an empty state, alert or feature a visual anchor."
            playground={playground}
        >
            <FeaturedIconDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
