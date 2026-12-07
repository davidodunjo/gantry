// Rating Badge's look, shared by both bases. Copied from Untitled UI's Rating Badge: laurel
// wreaths either side of stars, a title and a subtitle. `dark` is for light surfaces (dark text),
// `light` for dark ones (white text).
export const ratingBadgeThemeNames = ["dark", "light"] as const;

export const ratingBadgeThemes = {
    dark: { wreath: "", title: "text-foreground", subtitle: "text-secondary-foreground" },
    light: { wreath: "text-white", title: "text-white", subtitle: "text-white/70" },
};
