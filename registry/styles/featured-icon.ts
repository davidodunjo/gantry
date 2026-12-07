/* oxlint-disable shadcn/no-raw-colors -- Untitled's featured-icon palette (utility colours) is the point of this file. */
// Featured Icon's look, shared by both bases. Copied from Untitled UI's Featured Icon: a framed
// icon in six themes, four sizes (Untitled's sm to xl; `default` is its sm) and five colours.
// `default` is Untitled's brand colour, which is neutral in a monochrome theme.
export const featuredIconSizeNames = ["default", "md", "lg", "xl"] as const;
export const featuredIconColorNames = [
    "default",
    "gray",
    "destructive",
    "warning",
    "success",
] as const;
export const featuredIconThemeNames = [
    "light",
    "gradient",
    "dark",
    "outline",
    "modern",
    "modern-neue",
] as const;

export const featuredIconBaseClassName = "relative flex shrink-0 items-center justify-center";

export const featuredIconIconSizes = {
    default: "*:data-icon:size-4 *:data-icon:stroke-[2.25px]",
    md: "*:data-icon:size-5",
    lg: "*:data-icon:size-6",
    xl: "*:data-icon:size-7",
};

const tinted = {
    default: "text-foreground",
    gray: "text-muted-foreground",
    destructive: "text-red-600 dark:text-red-400",
    warning: "text-yellow-600 dark:text-yellow-400",
    success: "text-green-600 dark:text-green-400",
};

export const featuredIconThemes = {
    light: {
        base: "rounded-full",
        sizes: { default: "size-8", md: "size-10", lg: "size-12", xl: "size-14" },
        colors: {
            default: "bg-neutral-100 text-neutral-900 dark:bg-neutral-800 dark:text-neutral-50",
            gray: "bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400",
            destructive: "bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400",
            warning: "bg-yellow-100 text-yellow-600 dark:bg-yellow-950 dark:text-yellow-400",
            success: "bg-green-100 text-green-600 dark:bg-green-950 dark:text-green-400",
        },
    },
    gradient: {
        base: "rounded-full before:absolute before:inset-0 before:size-full before:rounded-full before:border before:mask-b-from-0% after:absolute after:block after:rounded-full",
        sizes: {
            default: "size-8 after:size-6 *:data-icon:size-4",
            md: "size-10 after:size-7 *:data-icon:size-4",
            lg: "size-12 after:size-8 *:data-icon:size-5",
            xl: "size-14 after:size-10 *:data-icon:size-5",
        },
        colors: {
            default:
                "text-primary-foreground before:border-neutral-200 before:bg-neutral-50 after:bg-primary dark:before:border-neutral-700 dark:before:bg-neutral-900",
            gray: "text-white before:border-neutral-200 before:bg-neutral-50 after:bg-neutral-600 dark:before:border-neutral-700 dark:before:bg-neutral-900",
            destructive:
                "text-white before:border-red-200 before:bg-red-50 after:bg-destructive dark:before:border-red-800 dark:before:bg-red-950",
            warning:
                "text-white before:border-yellow-200 before:bg-yellow-50 after:bg-yellow-600 dark:before:border-yellow-800 dark:before:bg-yellow-950",
            success:
                "text-white before:border-green-200 before:bg-green-50 after:bg-green-600 dark:before:border-green-800 dark:before:bg-green-950",
        },
    },
    dark: {
        base: "shadow-xs-skeuomorphic before:absolute before:inset-px before:border before:border-white/12 before:mask-b-from-0%",
        sizes: {
            default: "size-8 rounded-md before:rounded-[5px]",
            md: "size-10 rounded-lg before:rounded-[7px]",
            lg: "size-12 rounded-[10px] before:rounded-[9px]",
            xl: "size-14 rounded-xl before:rounded-[11px]",
        },
        colors: {
            default: "bg-primary text-primary-foreground",
            gray: "bg-neutral-600 text-white",
            destructive: "bg-destructive text-white",
            warning: "bg-yellow-600 text-white",
            success: "bg-green-600 text-white",
        },
    },
    modern: {
        base: "bg-background shadow-xs-skeuomorphic ring-1 ring-input ring-inset",
        sizes: {
            default: "size-8 rounded-md",
            md: "size-10 rounded-lg",
            lg: "size-12 rounded-[10px]",
            xl: "size-14 rounded-xl",
        },
        colors: { ...tinted, gray: "text-secondary-foreground" },
    },
    "modern-neue": {
        base: "bg-card ring-1 ring-border ring-inset before:absolute before:inset-1 before:ring-1 before:ring-border before:shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1),0px_3px_3px_0px_rgba(0,0,0,0.09),1px_8px_5px_0px_rgba(0,0,0,0.05),0px_0px_0px_1px_rgba(0,0,0,0.08),0px_-2px_2px_0px_rgba(0,0,0,0.13)_inset]",
        sizes: {
            default: "size-8 rounded-[8px] before:rounded-[4px]",
            md: "size-10 rounded-[10px] before:rounded-[6px]",
            lg: "size-12 rounded-[12px] before:rounded-[8px]",
            xl: "size-14 rounded-[14px] before:rounded-[10px]",
        },
        colors: tinted,
    },
    outline: {
        base: "before:absolute before:rounded-full before:border-2 before:border-current/30 after:absolute after:rounded-full after:border-2 after:border-current/10",
        sizes: {
            default: "size-4 before:size-6 after:size-8.5",
            md: "size-5 before:size-7 after:size-9.5",
            lg: "size-6 before:size-8 after:size-10.5",
            xl: "size-7 before:size-9 after:size-11.5",
        },
        colors: tinted,
    },
} as const;
