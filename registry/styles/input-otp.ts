// Input OTP's look, shared by the UI SDK and Base UI versions. Copied from Untitled UI's PinInput:
// separate bg-primary boxes with shadow-xs and a border-primary ring, 12px radius (8px up to 44px
// tall), the active box and every filled box on a 2px brand ring, the active box also on a 2px
// outline offset by 2px, an invalid box on a red ring, a blinking caret, and a muted dash between
// groups. Sizes: default, md, lg are 36, 40, 44px; xl is the large 64px.
// Untitled's gaps are 8px and 12px; Tight makes them 6px and 8px.
export const inputOtpSizeNames = ["default", "md", "lg", "xl"] as const;

export type InputOtpSize = (typeof inputOtpSizeNames)[number];

export const inputOtpClassName = "group/otp flex items-center has-disabled:opacity-50";

export const inputOtpGroupClassName = "flex items-center gap-1.5 group-data-[size=xl]/otp:gap-2";

const slotSizeClassNames: Record<InputOtpSize, string> = {
    default: "size-9 rounded-lg text-sm",
    md: "size-10 rounded-lg text-base",
    lg: "size-11 rounded-lg text-base",
    xl: "size-16 rounded-xl text-5xl",
};

export function inputOtpSlotClassName(size: InputOtpSize) {
    return `relative flex shrink-0 items-center justify-center bg-background font-medium text-foreground shadow-xs ring-1 ring-input transition-[box-shadow,background-color] duration-100 ease-linear ring-inset outline-hidden data-active:ring-2 data-active:ring-primary data-active:outline-2 data-active:outline-offset-2 data-active:outline-primary data-filled:ring-2 data-filled:ring-primary aria-invalid:ring-destructive/40 aria-invalid:data-active:ring-destructive aria-invalid:data-active:outline-destructive aria-invalid:data-filled:ring-destructive/40 aria-invalid:data-filled:text-destructive ${slotSizeClassNames[size]}`;
}

export const inputOtpCaretClassName =
    "pointer-events-none absolute inset-0 flex items-center justify-center";

export const inputOtpCaretLineClassName = "h-[1em] w-0.5 animate-caret-blink bg-primary";

export const inputOtpSeparatorClassName =
    "flex items-center text-input [&_svg]:size-5 [&_svg]:stroke-[2.5px]";

// The faint "0" in an empty box: Untitled's placeholder colour at 50%, and 40% in the large box.
export function inputOtpEmptyClassNames(size: InputOtpSize) {
    return size === "xl"
        ? { text: "text-icon-hover/40", placeholder: "placeholder:text-icon-hover/40" }
        : { text: "text-icon-hover/50", placeholder: "placeholder:text-icon-hover/50" };
}
