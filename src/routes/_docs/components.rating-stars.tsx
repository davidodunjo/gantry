import { ratingStarsSizeNames } from "@registry/styles/rating-stars";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import RatingStarsDemoPreview from "@/components/rating-stars-demo/RatingStarsDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/rating-stars")({
    validateSearch: validateBaseSearch,
    component: RatingStarsPage,
});

const ratings = ["0", "1.5", "3", "4.5", "5"] as const;

function RatingStarsPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [rating, setRating] = useState<(typeof ratings)[number]>("4.5");
    const [size, setSize] = useState<(typeof ratingStarsSizeNames)[number]>("default");

    return (
        <ComponentPage
            name="Rating Stars"
            description="Shows a rating out of five with partly filled stars."
        >
            <ComponentPlayground
                stageKey={`${base}-${size}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Rating"
                            options={ratings}
                            value={rating}
                            onChange={setRating}
                        />
                        <PlaygroundControl
                            label="Size"
                            options={ratingStarsSizeNames}
                            value={size}
                            onChange={setSize}
                        />
                    </div>
                }
            >
                <RatingStarsDemoPreview base={base} rating={Number(rating)} size={size} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
