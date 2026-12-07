// Button's look, shared by the UI SDK and Base UI versions so both render identically.
// Copied from Untitled UI's Button: sizes, rings, skeuomorphic shadow, colours per variant,
// 100ms linear transitions, a 2px focus outline offset by 2px, 50% opacity when disabled,
// and no press scale. Variant names follow shadcn: default is Untitled's primary, outline is
// secondary, ghost is tertiary, link is link-gray, destructive is primary-destructive.
import { cva } from "class-variance-authority";

export const buttonVariantNames = [
    "default",
    "outline",
    "secondary",
    "ghost",
    "destructive",
    "link",
] as const;

export const buttonSizeNames = [
    "xs",
    "default",
    "md",
    "lg",
    "xl",
    "icon-xs",
    "icon",
    "icon-md",
    "icon-lg",
    "icon-xl",
] as const;

type ButtonVariant = (typeof buttonVariantNames)[number];
type ButtonSize = (typeof buttonSizeNames)[number];

// The inner top highlight Untitled draws on solid buttons.
const solidHighlight =
    "before:pointer-events-none before:absolute before:inset-px before:rounded-[7px] before:border before:border-white/12 before:mask-b-from-0%";

// Untitled's quiet icon colours: fg-quaternary, darkening on hover.
const quietIcons = "[&_svg]:text-icon not-data-disabled:hover:[&_svg]:text-icon-hover";

const variantClassNames: Record<ButtonVariant, string> = {
    default: `bg-primary text-primary-foreground shadow-xs-skeuomorphic ring-1 ring-transparent ring-inset not-data-disabled:hover:bg-primary-hover data-loading:bg-primary-hover data-pending:bg-primary-hover [&_svg]:text-primary-foreground/60 not-data-disabled:hover:[&_svg]:text-primary-foreground/70 ${solidHighlight}`,
    outline: `bg-background text-secondary-foreground shadow-xs-skeuomorphic ring-1 ring-input ring-inset not-data-disabled:hover:bg-accent not-data-disabled:hover:text-accent-foreground aria-expanded:bg-accent data-loading:bg-accent data-pending:bg-accent ${quietIcons}`,
    secondary: `bg-secondary text-secondary-foreground not-data-disabled:hover:bg-tertiary not-data-disabled:hover:text-accent-foreground aria-expanded:bg-tertiary data-loading:bg-tertiary data-pending:bg-tertiary ${quietIcons}`,
    ghost: `text-muted-foreground not-data-disabled:hover:bg-accent not-data-disabled:hover:text-accent-foreground aria-expanded:bg-accent data-loading:bg-accent data-pending:bg-accent ${quietIcons}`,
    destructive: `bg-destructive text-white shadow-xs-skeuomorphic ring-1 ring-transparent ring-inset focus-visible:outline-destructive not-data-disabled:hover:bg-destructive-hover data-loading:bg-destructive-hover data-pending:bg-destructive-hover [&_svg]:text-white/60 not-data-disabled:hover:[&_svg]:text-white/70 ${solidHighlight}`,
    link: `rounded text-muted-foreground underline decoration-transparent underline-offset-4 not-data-disabled:hover:text-accent-foreground not-data-disabled:hover:decoration-icon ${quietIcons}`,
};

const sizeClassNames: Record<ButtonSize, string> = {
    xs: "h-8 gap-1 px-3 text-sm has-data-[icon=inline-end]:pe-2.5 has-data-[icon=inline-start]:ps-2.5 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='size-'])]:stroke-[2.25px]",
    default:
        "h-9 gap-1 px-3.5 text-sm has-data-[icon=inline-end]:pe-3 has-data-[icon=inline-start]:ps-3",
    md: "h-10 gap-1 px-4 text-sm has-data-[icon=inline-end]:pe-3.5 has-data-[icon=inline-start]:ps-3.5",
    lg: "h-11 gap-1.5 px-4.5 text-base has-data-[icon=inline-end]:pe-4 has-data-[icon=inline-start]:ps-4",
    xl: "h-12 gap-1.5 px-5 text-base has-data-[icon=inline-end]:pe-4.5 has-data-[icon=inline-start]:ps-4.5",
    "icon-xs":
        "size-8 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='size-'])]:stroke-[2.25px]",
    icon: "size-9",
    "icon-md": "size-10",
    "icon-lg": "size-11",
    "icon-xl": "size-12",
};

export const buttonVariants = cva(
    "group/button relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg font-medium whitespace-nowrap outline-ring transition-[color,background-color,box-shadow,text-decoration-color,opacity] duration-100 ease-linear select-none focus-visible:outline-2 focus-visible:outline-offset-2 aria-invalid:ring-2 aria-invalid:ring-destructive/40 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-loading:cursor-wait data-pending:cursor-wait [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-colors [&_svg]:duration-100 [&_svg]:ease-linear [&_svg:not([class*='size-'])]:size-5",
    {
        variants: { variant: variantClassNames, size: sizeClassNames },
        compoundVariants: [{ variant: "link", className: "h-auto p-0" }],
        defaultVariants: { variant: "default", size: "default" },
    },
);

// Hidden while loading or pending, so the spinner shows alone and the width never changes.
export const buttonContentClassName =
    "contents group-data-loading/button:invisible group-data-pending/button:invisible";

export const buttonSpinnerClassName =
    "absolute inset-0 m-auto hidden group-data-loading/button:block group-data-pending/button:block";
