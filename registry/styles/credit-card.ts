/* oxlint-disable shadcn/no-raw-colors -- A payment card is artwork: fixed white, black and gradient colours that must not follow the theme. */
export const creditCardVariantNames = [
    "brand-dark",
    "brand-light",
    "gray-dark",
    "gray-light",
    "transparent",
    "transparent-gradient",
    "transparent-strip",
    "gray-strip",
    "gradient-strip",
    "salmon-strip",
    "gray-strip-vertical",
    "gradient-strip-vertical",
    "salmon-strip-vertical",
] as const;

export const creditCardStripVariants = [
    "transparent-strip",
    "gray-strip",
    "gradient-strip",
    "salmon-strip",
] as const;
export const creditCardVerticalStripVariants = [
    "gray-strip-vertical",
    "gradient-strip-vertical",
    "salmon-strip-vertical",
] as const;
export const creditCardColorLogoVariants = [
    "brand-dark",
    "brand-light",
    "gray-dark",
    "gray-light",
] as const;

const edgeClassName =
    "before:pointer-events-none before:absolute before:inset-0 before:z-1 before:rounded-[inherit] before:mask-linear-135 before:mask-linear-to-white/20 before:ring-1";

const lightEdgeClassName = `${edgeClassName} before:ring-white/30 before:ring-inset`;

const darkEdgeClassName = `${edgeClassName} before:ring-black/10 before:ring-inset`;

const glassClassName = "bg-linear-to-br from-white/30 to-transparent";

const whiteText = {
    company: "text-white",
    footerText: "text-white",
    paypassIcon: "text-white",
    cardTypeRoot: "bg-white/10",
};

const transparentStyle = {
    ...whiteText,
    root: `bg-black/10 ${glassClassName} backdrop-blur-[6px] ${lightEdgeClassName}`,
};

const darkStyle = {
    ...whiteText,
    root: `bg-linear-to-tr from-neutral-900 to-neutral-700 ${lightEdgeClassName}`,
};

const lightStyle = {
    root: `bg-neutral-100 ${darkEdgeClassName}`,
    company: "text-neutral-700",
    footerText: "text-neutral-700",
    paypassIcon: "text-white",
    cardTypeRoot: "bg-white",
};

export const creditCardStyles = {
    transparent: transparentStyle,
    "transparent-gradient": transparentStyle,
    "brand-dark": darkStyle,
    "brand-light": lightStyle,
    "gray-dark": darkStyle,
    "gray-light": { ...lightStyle, paypassIcon: "text-neutral-400" },

    "transparent-strip": {
        ...whiteText,
        root: `${glassClassName} backdrop-blur-[6px] ${lightEdgeClassName}`,
    },
    "gray-strip": {
        ...whiteText,
        root: `bg-neutral-100 ${lightEdgeClassName}`,
        company: "text-neutral-700",
        paypassIcon: "text-neutral-400",
    },
    "gradient-strip": {
        ...whiteText,
        root: `bg-linear-to-b from-[#A5C0EE] to-[#FBC5EC] ${lightEdgeClassName}`,
    },
    "salmon-strip": {
        ...whiteText,
        root: `bg-[#F4D9D0] ${lightEdgeClassName}`,
        company: "text-neutral-700",
    },

    "gray-strip-vertical": {
        ...whiteText,
        root: `${glassClassName} ${lightEdgeClassName}`,
        paypassIcon: "text-neutral-400",
    },
    "gradient-strip-vertical": {
        ...whiteText,
        root: `bg-linear-to-b from-[#FBC2EB] to-[#A18CD1] ${lightEdgeClassName}`,
    },
    "salmon-strip-vertical": { ...whiteText, root: `bg-[#F4D9D0] ${lightEdgeClassName}` },
};
