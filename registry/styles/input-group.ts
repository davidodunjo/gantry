// Input Group's look, shared by the UI SDK and Base UI versions. The group is Input's field
// (Untitled's bg-primary, shadow-xs, border-primary ring, 2px brand ring on focus) with the ring on
// the group, so icons, text and buttons sit inside it and the control inside is bare. Untitled's
// attached addons (a "https://" box joined to the input) are the `attached` addon: the same
// ring around everything with a border-primary divider where the box ends.
import type { InputSize } from "@registry/styles/input";

export const inputGroupClassName =
    "group/input-group relative flex w-full min-w-0 items-center rounded-lg bg-background text-foreground shadow-xs ring-1 ring-input outline-hidden transition-shadow duration-100 ease-linear ring-inset has-[input:focus,textarea:focus]:ring-2 has-[input:focus,textarea:focus]:ring-primary has-[[aria-invalid=true]]:ring-destructive/40 has-[[aria-invalid=true]]:has-[input:focus,textarea:focus]:ring-destructive has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50 has-[>textarea]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:flex-col";

// The control inside is bare: no ring, fill or shadow of its own, and padding by size.
const controlSizeClassNames: Record<InputSize, string> = {
    default: "px-3 py-2 text-sm",
    md: "px-3 py-2 text-base",
    lg: "px-3.5 py-2.5 text-base",
};

export function inputGroupControlClassName(size: InputSize) {
    return `min-w-0 flex-1 rounded-none bg-transparent text-foreground shadow-none ring-0 outline-hidden placeholder:text-icon-hover focus:ring-0 disabled:cursor-not-allowed aria-invalid:ring-0 aria-invalid:focus:ring-0 data-invalid:ring-0 data-invalid:focus:ring-0 group-has-[>[data-align=inline-start]]/input-group:ps-2 group-has-[>[data-align=inline-end]]/input-group:pe-2 ${controlSizeClassNames[size]}`;
}

export const inputGroupTextareaClassName =
    "min-h-16 flex-1 resize-none field-sizing-content group-has-[>[data-align=block-start]]/input-group:pt-2 group-has-[>[data-align=block-end]]/input-group:pb-2";

const addonBaseClassName =
    "flex shrink-0 cursor-text items-center justify-center gap-2 text-muted-foreground select-none [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='size-'])]:stroke-[2.25px] [&_svg:not([class*='text-'])]:text-icon";

const addonSizeClassNames: Record<InputSize, string> = {
    default: "text-sm",
    md: "text-base",
    lg: "text-base",
};

export function inputGroupAddonClassName(size: InputSize) {
    return `${addonBaseClassName} ${addonSizeClassNames[size]}`;
}

export const inputGroupAddonAlignClassNames = {
    "inline-start": "order-first ps-3 group-data-[size=lg]/input-group:ps-3.5",
    "inline-end": "order-last pe-3 group-data-[size=lg]/input-group:pe-3.5",
    "block-start":
        "order-first w-full justify-start px-3 pt-2.5 group-data-[size=lg]/input-group:px-3.5",
    "block-end":
        "order-last w-full justify-start px-3 pb-2.5 group-data-[size=lg]/input-group:px-3.5",
} as const;

// Untitled's attached addon: a text box with a divider, not a bare icon.
export const inputGroupAttachedClassNames = {
    "inline-start":
        "self-stretch border-e border-input px-3 group-data-[size=lg]/input-group:px-3.5",
    "inline-end": "self-stretch border-s border-input px-3 group-data-[size=lg]/input-group:px-3.5",
} as const;

export const inputGroupTextClassName =
    "flex items-center gap-2 text-muted-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4";

// Quiet 24px actions inside the field, as the brief asks: ghost buttons, 24px tall.
export const inputGroupButtonClassNames = {
    xs: "h-6 gap-1 rounded-md px-1.5 text-xs [&_svg:not([class*='size-'])]:size-4",
    "icon-xs": "size-6 rounded-md p-0 [&_svg:not([class*='size-'])]:size-4",
} as const;
