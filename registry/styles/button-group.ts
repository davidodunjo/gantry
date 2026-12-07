// Button Group's look, shared by both bases. Untitled UI's button group joins its buttons into
// one bar (1px overlap, only the outer corners round, the focused one rises). Gantry adds `pill`
// (duet idea 1): one filled pill holding small ghost buttons, no ring or shadow.
import { cva } from "class-variance-authority";

export const buttonGroupVariantNames = ["default", "pill"] as const;
export const buttonGroupOrientationNames = ["horizontal", "vertical"] as const;

export const buttonGroupVariants = cva(
    "relative z-0 flex w-fit items-stretch *:focus-visible:z-10",
    {
        variants: {
            variant: {
                // Children are Buttons (outline or secondary): they overlap by a pixel and share corners.
                default:
                    "rounded-lg shadow-xs *:aria-pressed:bg-accent *:aria-pressed:text-accent-foreground *:data-pressed:bg-accent *:data-pressed:text-accent-foreground",
                // One filled pill; the buttons inside are ghost, 28px high, fully round.
                pill: "items-center gap-0.5 rounded-2xl bg-foreground/6 px-1 py-0.5 *:h-7 *:rounded-full *:px-1.5 *:text-xs *:has-data-[icon=inline-end]:pe-1.5 *:has-data-[icon=inline-start]:ps-1.5 *:aria-pressed:bg-accent *:data-pressed:bg-accent",
            },
            orientation: { horizontal: "flex-row", vertical: "flex-col" },
        },
        compoundVariants: [
            {
                variant: "default",
                orientation: "horizontal",
                className:
                    "*:not-first:-ml-px *:not-first:rounded-l-none *:not-last:rounded-r-none",
            },
            {
                variant: "default",
                orientation: "vertical",
                className:
                    "*:not-first:-mt-px *:not-first:rounded-t-none *:not-last:rounded-b-none",
            },
        ],
        defaultVariants: { variant: "default", orientation: "horizontal" },
    },
);

export const buttonGroupTextClassName =
    "flex items-center gap-2 rounded-lg bg-muted px-3.5 text-sm font-medium text-secondary-foreground ring-1 ring-input ring-inset [&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:text-icon";

export const buttonGroupSeparatorClassName =
    "relative z-10 shrink-0 self-stretch bg-input data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-auto data-[orientation=vertical]:w-px";
