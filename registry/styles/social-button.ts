// Social Button's look, shared by both bases. Copied from Untitled UI's Social Button: it wears
// Button's md (40px) and lg (44px) sizes. Theme `brand` paints each network's own colour (Google
// stays white), `color` is a white button with a coloured logo, `gray` a white button with a
// grey logo. Icon-only buttons are square.
export const socialNames = ["google", "facebook", "apple", "twitter", "figma", "dribble"] as const;
export const socialThemeNames = ["brand", "color", "gray"] as const;
export const socialSizeNames = ["md", "lg"] as const;

export type Social = (typeof socialNames)[number];

// Solid brand fills. Google is outline, like Untitled's.
export const socialBrandClassNames: Record<Social, string> = {
    google: "",
    facebook: "bg-[#1877F2] not-data-disabled:hover:bg-[#0C63D4]",
    apple: "bg-black not-data-disabled:hover:bg-black",
    twitter: "bg-black not-data-disabled:hover:bg-black",
    figma: "bg-black not-data-disabled:hover:bg-black",
    dribble: "bg-[#EA4C89] not-data-disabled:hover:bg-[#E62872]",
};

export const socialLogoClassNames = {
    md: "size-4",
    lg: "size-5",
} as const;

export const socialLabelGapClassNames = { md: "gap-2", lg: "gap-2.5" } as const;

// Untitled's social buttons pad 14px (md) and 16px (lg), 2px under Button's own on md.
export const socialPaddingClassNames = { md: "px-3.5", lg: "px-4" } as const;
