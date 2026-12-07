import * as BaseRatingBadge from "@registry/bases/base/ui/rating-badge";
import * as UiSdkRatingBadge from "@registry/bases/ui-sdk/ui/rating-badge";
import type { ratingBadgeThemeNames } from "@registry/styles/rating-badge";
import type { ComponentBase } from "@/configs/componentBases";
import { cn } from "@/lib/utils";

export const ratingBadgeDemoRatings = ["3", "4.5", "5"] as const;

type RatingBadgeDemoPreviewProps = {
    base: ComponentBase;
    theme: (typeof ratingBadgeThemeNames)[number];
    rating: (typeof ratingBadgeDemoRatings)[number];
};

function RatingBadgeDemoPreview({ base, theme, rating }: RatingBadgeDemoPreviewProps) {
    const { RatingBadge } = base === "base" ? BaseRatingBadge : UiSdkRatingBadge;

    return (
        <div
            className={cn(
                "flex items-center justify-center rounded-xl p-6",
                theme === "light" && "bg-tooltip",
            )}
        >
            <RatingBadge theme={theme} rating={Number(rating)} />
        </div>
    );
}

export default RatingBadgeDemoPreview;
