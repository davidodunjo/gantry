export const ratingStarsSizeNames = ["xs", "default", "md"] as const;

export const ratingStarsSizes = {
    xs: "size-4",
    default: "size-5",
    md: "size-6",
};

export function getStarProgress(position: number, rating: number, maxRating = 5) {
    const clamped = Math.min(Math.max(rating, 0), maxRating);
    const diff = clamped - position;
    if (diff >= 1) return 100;
    if (diff <= 0) return 0;
    return Math.round(diff * 100);
}
