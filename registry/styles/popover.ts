export const popupSurfaceClassName =
    "rounded-lg bg-popover text-popover-foreground shadow-lg ring-1 ring-border outline-hidden";

export const popupMotionClassName =
    "origin-(--transform-origin) transition-[opacity,translate] duration-150 ease-out data-ending-style:opacity-0 data-ending-style:duration-100 data-ending-style:ease-in data-starting-style:opacity-0 data-[side=bottom]:data-ending-style:-translate-y-0.5 data-[side=bottom]:data-starting-style:-translate-y-0.5 data-[side=left]:data-ending-style:translate-x-0.5 data-[side=left]:data-starting-style:translate-x-0.5 data-[side=right]:data-ending-style:-translate-x-0.5 data-[side=right]:data-starting-style:-translate-x-0.5 data-[side=top]:data-ending-style:translate-y-0.5 data-[side=top]:data-starting-style:translate-y-0.5";

export const popoverContentClassName = `z-50 flex w-72 max-w-(--available-width) flex-col gap-2 p-3 text-sm ${popupSurfaceClassName} ${popupMotionClassName}`;

export const popoverHeaderClassName = "flex flex-col gap-0.5";

export const popoverTitleClassName = "text-sm font-medium text-foreground";

export const popoverDescriptionClassName = "text-sm text-muted-foreground";
