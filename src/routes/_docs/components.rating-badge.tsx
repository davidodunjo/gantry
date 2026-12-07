import { ratingBadgeThemeNames } from "@registry/styles/rating-badge";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import RatingBadgeDemoPreview, {
    ratingBadgeDemoRatings,
} from "@/components/rating-badge-demo/RatingBadgeDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/rating-badge")({
    component: RatingBadgePage,
});

function RatingBadgePage() {
    const base = useComponentBase();
    const playground = usePlayground({
        theme: { options: ratingBadgeThemeNames, initial: "dark" },
        rating: { options: ratingBadgeDemoRatings, initial: "5", restage: false },
    });

    return (
        <ComponentPage
            name="Rating Badge"
            description="An award-style badge: laurel wreaths around stars, a title and a review count."
            playground={playground}
        >
            <RatingBadgeDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
