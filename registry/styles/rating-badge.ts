export const ratingBadgeThemeNames = ["dark", "light"] as const;

export const ratingBadgeThemes = {
    dark: { wreath: "", title: "text-foreground", subtitle: "text-secondary-foreground" },
    light: { wreath: "text-white", title: "text-white", subtitle: "text-white/70" },
};
