// Dot Icon's look, shared by both bases. Copied from Untitled UI's Dot: a filled circle in
// currentColor, 8px (Untitled's sm, `default` here) or 10px.
export const dotIconSizeNames = ["default", "md"] as const;

export const dotIconSizes = {
    default: { box: 8, center: 4, radius: 2.5 },
    md: { box: 10, center: 5, radius: 4 },
};
