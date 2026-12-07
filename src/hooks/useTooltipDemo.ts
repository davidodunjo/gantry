import { useState } from "react";

export const tooltipDemoSides = ["top", "right", "bottom", "left"] as const;

// The Tooltip page's playground state.
export function useTooltipDemo() {
    const [side, setSide] = useState<(typeof tooltipDemoSides)[number]>("top");

    return { side, setSide };
}

export type TooltipDemo = ReturnType<typeof useTooltipDemo>;
