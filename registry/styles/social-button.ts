export const socialNames = ["google", "facebook", "apple", "twitter", "figma", "dribble"] as const;
export const socialThemeNames = ["brand", "color", "gray"] as const;
export const socialSizeNames = ["md", "lg"] as const;

export type Social = (typeof socialNames)[number];

const blackBrandClassName = "bg-black not-data-disabled:hover:bg-black";

export const socialBrandClassNames: Record<Social, string> = {
    google: "",
    facebook: "bg-[#1877F2] not-data-disabled:hover:bg-[#0C63D4]",
    apple: blackBrandClassName,
    twitter: blackBrandClassName,
    figma: blackBrandClassName,
    dribble: "bg-[#EA4C89] not-data-disabled:hover:bg-[#E62872]",
};

export const socialLogoClassNames = {
    md: "size-4",
    lg: "size-5",
} as const;

export const socialLabelGapClassNames = { md: "gap-2", lg: "gap-2.5" } as const;

export const socialPaddingClassNames = { md: "px-3.5", lg: "px-4" } as const;
