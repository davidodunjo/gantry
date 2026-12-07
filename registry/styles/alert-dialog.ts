// Alert Dialog's look, shared by the UI SDK and Base UI versions. It is Dialog's surface (Untitled UI's
// stacked modals) without the close button, plus Untitled's "modern" featured icon as the media: a 40px
// square with an 8px radius, bg-primary, a 1px border-primary ring and the skeuomorphic shadow, its 20px
// icon in fg-secondary, 16px above the title. Everything else follows Dialog, Tight density included.
// Untitled's destructive modal colours the icon and the action red; Gantry does the same with
// `destructive`.
export {
    dialogContentClassName as alertDialogContentClassName,
    dialogDescriptionClassName as alertDialogDescriptionClassName,
    dialogFooterClassName as alertDialogFooterClassName,
    dialogOverlayClassName as alertDialogOverlayClassName,
    dialogTitleClassName as alertDialogTitleClassName,
} from "@registry/styles/dialog";

// No close button, so the header runs the full width.
export const alertDialogHeaderClassName = "flex flex-col gap-0.5";

export const alertDialogMediaClassName =
    "mb-3.5 flex size-10 shrink-0 items-center justify-center rounded-lg bg-background text-secondary-foreground shadow-xs-skeuomorphic ring-1 ring-input ring-inset data-[variant=destructive]:text-destructive [&_svg:not([class*='size-'])]:size-5";
