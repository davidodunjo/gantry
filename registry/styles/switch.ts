// Switch's look, shared by the UI SDK and Base UI versions.
// Copied from Untitled UI's Toggle: a 36x20 track (44x24 at md) with 2px of padding on bg-tertiary
// and a hairline 0.5px border-secondary ring, a solid brand fill when on, a white thumb with a
// small shadow that slides 150ms, 50% opacity disabled and a 2px focus outline offset by 2px.
// Brand is monochrome here, so the track fills with `primary` and the thumb turns `primary-foreground`.

export const switchSizeNames = ["default", "md"] as const;

export type SwitchSize = (typeof switchSizeNames)[number];

const sizeClassNames: Record<SwitchSize, string> = {
    default: "h-5 w-9 [&>*]:size-4 [&>*]:group-data-checked/switch:translate-x-4",
    md: "h-6 w-11 [&>*]:size-5 [&>*]:group-data-checked/switch:translate-x-5",
};

export function switchClassName(size: SwitchSize) {
    return `group/switch relative inline-flex shrink-0 cursor-pointer items-center rounded-full bg-tertiary p-0.5 ring-[0.5px] ring-border outline-ring ring-inset transition-colors duration-150 ease-linear focus-visible:outline-2 focus-visible:outline-offset-2 data-checked:bg-primary not-data-disabled:data-checked:hover:bg-primary-hover aria-invalid:ring-1 aria-invalid:ring-destructive data-disabled:cursor-not-allowed data-disabled:opacity-50 ${sizeClassNames[size]}`;
}

// A white thumb, which turns dark on a light track in dark mode.
export const switchThumbClassName =
    "pointer-events-none block rounded-full bg-white shadow-sm transition-[translate,background-color] duration-150 ease-in-out group-data-checked/switch:bg-primary-foreground";
