import { ratingStarsSizeNames } from "@registry/styles/rating-stars";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import RatingStarsDemoPreview, {
    ratingStarsDemoRatings,
} from "@/components/rating-stars-demo/RatingStarsDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/rating-stars")({
    component: RatingStarsPage,
});

function RatingStarsPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        rating: { options: ratingStarsDemoRatings, initial: "4.5", restage: false },
        size: { options: ratingStarsSizeNames, initial: "default" },
    });

    return (
        <ComponentPage
            name="Rating Stars"
            description="Shows a rating out of five with partly filled stars."
            playground={playground}
        >
            <RatingStarsDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
