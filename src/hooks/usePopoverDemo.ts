import { useState } from "react";

export const popoverDemoSides = ["top", "right", "bottom", "left"] as const;
export const popoverDemoAligns = ["start", "center", "end"] as const;

// The Popover page's playground state.
export function usePopoverDemo() {
    const [side, setSide] = useState<(typeof popoverDemoSides)[number]>("bottom");
    const [align, setAlign] = useState<(typeof popoverDemoAligns)[number]>("center");

    return { side, setSide, align, setAlign };
}

export type PopoverDemo = ReturnType<typeof usePopoverDemo>;
