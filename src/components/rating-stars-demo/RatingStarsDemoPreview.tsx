import { RatingStars as BaseRatingStars } from "@registry/bases/base/ui/rating-stars";
import { RatingStars as UiSdkRatingStars } from "@registry/bases/ui-sdk/ui/rating-stars";
import type { ratingStarsSizeNames } from "@registry/styles/rating-stars";
import type { ComponentBase } from "@/configs/componentBases";

type RatingStarsDemoPreviewProps = {
    base: ComponentBase;
    rating: number;
    size: (typeof ratingStarsSizeNames)[number];
};

function RatingStarsDemoPreview({ base, rating, size }: RatingStarsDemoPreviewProps) {
    const RatingStars = base === "base" ? BaseRatingStars : UiSdkRatingStars;
    return (
        <div className="flex items-center gap-2 p-6">
            <RatingStars rating={rating} size={size} />
            <span className="text-sm font-medium text-secondary-foreground">
                {rating.toFixed(1)}
            </span>
        </div>
    );
}

export default RatingStarsDemoPreview;
