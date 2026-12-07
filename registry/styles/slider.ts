// Slider's look, shared by the UI SDK and Base UI versions.
// Copied from Untitled UI's Slider: an 8px full-radius track in bg-quaternary, a solid brand fill,
// and a 24px white thumb with a 2px brand ring, a medium shadow and a 2px focus outline offset by
// 2px. The control is 24px high. Brand is monochrome here, so the fill and thumb ring are `primary`.
export const sliderClassName = "w-full";

export const sliderControlClassName =
    "relative flex h-6 w-full touch-none items-center select-none data-disabled:cursor-not-allowed data-disabled:opacity-50";

export const sliderTrackClassName =
    "relative h-2 w-full grow rounded-full bg-border select-none dark:bg-input";

export const sliderIndicatorClassName = "h-full rounded-full bg-primary select-none";

export const sliderThumbClassName =
    "box-border block size-6 shrink-0 cursor-grab rounded-full bg-background shadow-md ring-2 ring-primary outline-ring ring-inset select-none has-focus-visible:outline-2 has-focus-visible:outline-offset-2 data-dragging:cursor-grabbing data-disabled:pointer-events-none";
