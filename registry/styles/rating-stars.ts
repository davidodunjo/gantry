// Rating Stars' look, shared by both bases. Copied from Untitled UI's Rating Stars: yellow-400
// stars over a neutral track, partly filled by a clip. Sizes: default is Untitled's 20px star,
// xs is the 16px one its Rating Badge uses, md is 24px.
export const ratingStarsSizeNames = ["xs", "default", "md"] as const;

export const ratingStarsSizes = {
    xs: "size-4",
    default: "size-5",
    md: "size-6",
};

// How much of star `position` (0-based) is filled, 0 to 100.
export function getStarProgress(position: number, rating: number, maxRating = 5) {
    const clamped = Math.min(Math.max(rating, 0), maxRating);
    const diff = clamped - position;
    if (diff >= 1) return 100;
    if (diff <= 0) return 0;
    return Math.round(diff * 100);
}
