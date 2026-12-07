import { ratingBadgeThemeNames } from "@registry/styles/rating-badge";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import RatingBadgeDemoPreview from "@/components/rating-badge-demo/RatingBadgeDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/rating-badge")({
    validateSearch: validateBaseSearch,
    component: RatingBadgePage,
});

const ratings = ["3", "4.5", "5"] as const;

function RatingBadgePage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [theme, setTheme] = useState<(typeof ratingBadgeThemeNames)[number]>("dark");
    const [rating, setRating] = useState<(typeof ratings)[number]>("5");

    return (
        <ComponentPage
            name="Rating Badge"
            description="An award-style badge: laurel wreaths around stars, a title and a review count."
        >
            <ComponentPlayground
                stageKey={`${base}-${theme}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Theme"
                            options={ratingBadgeThemeNames}
                            value={theme}
                            onChange={setTheme}
                        />
                        <PlaygroundControl
                            label="Rating"
                            options={ratings}
                            value={rating}
                            onChange={setRating}
                        />
                    </div>
                }
            >
                <RatingBadgeDemoPreview base={base} theme={theme} rating={Number(rating)} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
