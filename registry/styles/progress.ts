// Progress's look, shared by both bases. Copied from Untitled UI's progress bar: an 8px track in
// bg-quaternary (neutral-200, dark neutral-700), a fully filled 8px-radius bar in the brand colour
// (neutral-900 here), a 75ms linear change and a 14px medium tabular value. Untitled puts the value
// beside or under the bar; Gantry's is a label row above it, label left and value right. Without a
// value the bar is a 40% highlight sweeping across, still and full when motion is reduced.
export const progressClassName = "flex w-full flex-wrap items-center gap-x-3 gap-y-2";

export const progressLabelClassName = "text-sm font-medium text-foreground";

export const progressValueClassName =
    "ms-auto text-sm font-medium text-secondary-foreground tabular-nums";

export const progressTrackClassName =
    "relative h-2 w-full overflow-hidden rounded-md bg-border dark:bg-input";

export const progressIndicatorClassName =
    "h-full rounded-md bg-primary transition-[width] duration-75 ease-linear data-indeterminate:w-2/5 data-indeterminate:animate-progress-sweep data-indeterminate:transition-none motion-reduce:data-indeterminate:w-full motion-reduce:data-indeterminate:animate-none";
