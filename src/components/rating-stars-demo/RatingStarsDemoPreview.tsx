import * as BaseRatingStars from "@registry/bases/base/ui/rating-stars";
import * as UiSdkRatingStars from "@registry/bases/ui-sdk/ui/rating-stars";
import type { ratingStarsSizeNames } from "@registry/styles/rating-stars";
import type { ComponentBase } from "@/configs/componentBases";

export const ratingStarsDemoRatings = ["0", "1.5", "3", "4.5", "5"] as const;

type RatingStarsDemoPreviewProps = {
    base: ComponentBase;
    rating: (typeof ratingStarsDemoRatings)[number];
    size: (typeof ratingStarsSizeNames)[number];
};

function RatingStarsDemoPreview({ base, rating, size }: RatingStarsDemoPreviewProps) {
    const { RatingStars } = base === "base" ? BaseRatingStars : UiSdkRatingStars;
    const ratingValue = Number(rating);

    return (
        <div className="flex items-center gap-2 p-6">
            <RatingStars rating={ratingValue} size={size} />
            <span className="text-sm font-medium text-secondary-foreground">
                {ratingValue.toFixed(1)}
            </span>
        </div>
    );
}

export default RatingStarsDemoPreview;
