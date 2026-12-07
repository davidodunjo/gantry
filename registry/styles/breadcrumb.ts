// Breadcrumb's look, shared by the UI SDK and Base UI versions. Untitled UI's breadcrumbs are
// 14px medium links in text-quaternary that darken on hover, a current page in text-secondary,
// and 16px fg-quaternary chevrons between them. Spacing is Tight: 6px between parts.
export const breadcrumbClassName = "text-sm";

export const breadcrumbListClassName =
    "flex flex-wrap items-center gap-1.5 wrap-break-word font-medium text-icon-hover";

export const breadcrumbItemClassName = "inline-flex items-center gap-1.5";

export const breadcrumbLinkClassName =
    "inline-flex items-center gap-1.5 rounded text-icon-hover outline-ring transition-colors duration-100 ease-linear hover:text-secondary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 [&_svg]:size-5 [&_svg]:shrink-0 [&_svg]:text-icon";

export const breadcrumbPageClassName = "font-medium text-secondary-foreground";

export const breadcrumbSeparatorClassName =
    "flex items-center text-input [&_svg]:size-4 [&_svg]:shrink-0 rtl:[&_svg]:rotate-180";

export const breadcrumbEllipsisClassName =
    "flex size-5 items-center justify-center text-icon [&_svg]:size-4";
